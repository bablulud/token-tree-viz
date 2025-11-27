import textwrap

class TokenTree:
    # Keep track of a global incrementing node id
    next_node_id = 0
    max_gen_count = 1
    top_2_gen_counts = set()  # Track the top 2 unique gen_count values

    def __init__(self, token_id, token_bytes, log_prob):
        self.token_id = token_id
        self.token_bytes = token_bytes
        self.log_prob = log_prob
        self.children = {}
        self.gen_count = 0
        self.last_message = None

        # Assign the node id and increment the global counter
        self.node_id = TokenTree.next_node_id
        TokenTree.next_node_id += 1

    def merge_children(self, token_trees):
        for token_tree in token_trees:
            if token_tree.token_id in self.children.keys():
                self.children[token_tree.token_id].merge_children(token_tree.children.values())
            else:
                self.children[token_tree.token_id] = token_tree

    def __str__(self):
        return f"{self.token_id} -> [{self.children}]"

    def token_utf8_escaped(self):
        return self.token_bytes.decode("utf-8", "backslashreplace").replace('"', '\\"').replace("\n", "\\\\n").replace(" ", '⎵')

    @staticmethod
    def _compute_fill_color(node):
        """Compute fill color for a node based on its gen_count."""
        if node.gen_count == 0:
            return "gray80"
        display_color_value = node.gen_count / TokenTree.max_gen_count if node.gen_count <= TokenTree.max_gen_count else 1
        return f"0.45 {display_color_value} 0.85"

    @staticmethod
    def _darken_color(color):
        """Darken a color for better readability in message nodes."""
        # Handle gray colors
        if color.startswith('gray'):
            return "gray40"  # Much darker gray

        # Handle HSL colors (format: "H S L")
        if ' ' in color:
            parts = color.split()
            if len(parts) == 3:
                try:
                    h, s, l = parts
                    # Reduce lightness significantly for darker color
                    new_l = float(l) * 0.4  # Make it 60% darker
                    return f"{h} {s} {new_l}"
                except:
                    pass

        # Default fallback
        return "gray30"

    def _collect_gen_counts(self):
        """Collect all gen_counts from the tree to find top 2."""
        gen_counts = []

        def traverse(node):
            if node.gen_count > 0:  # Only count nodes with gen_count > 0
                gen_counts.append(node.gen_count)
            for child in node.children.values():
                traverse(child)

        traverse(self)

        # Get top 2 unique gen_count values
        unique_counts = sorted(set(gen_counts), reverse=True)[:2]
        TokenTree.top_2_gen_counts = set(unique_counts)

    def _propagate_colors(self):
        """Propagate colors from children to parents in post-order traversal."""
        # First, recursively propagate colors for all children
        for child in self.children.values():
            child._propagate_colors()

        # Skip root node (node 0) - it should remain white
        if self.node_id == 0:
            self.fill_color = "white"
            return

        # If node has no children, use its own color
        if len(self.children) == 0:
            self.fill_color = self._compute_fill_color(self)
            return

        # Always select child with highest gen_count, regardless of color
        best_child = max(self.children.values(), key=lambda c: c.gen_count)
        self.fill_color = best_child.fill_color

    def to_graphviz_node(self, show_token_id=True, show_log_prob=True, show_gen_count=True, show_message=True):
        print(f"to_graphviz_node show_token_id = {show_token_id}")

        # Use the propagated fill_color (set by _propagate_colors)
        fill_color = getattr(self, 'fill_color', self._compute_fill_color(self))

        if self.node_id > 0:
            label = f"{self.token_utf8_escaped()}"
            if show_gen_count:
                label += f"\\nx{self.gen_count}"
            if show_token_id:
                label += f"\\n[{self.token_id}]"
            if show_log_prob:
                label += f"\\n@ {round(self.log_prob, 2)}"

            other = f"style=\"rounded,filled\" fillcolor=\"{fill_color}\""

            output = f"n{self.node_id} [label=\"{label}\" {other} fontname=\"Inter, sans-serif\" margin=\"0.2,0.1\"]\n"
        else:
            # Node 0: Use a box shape with image (will be replaced with AI icon via JavaScript)
            output = f"n{self.node_id} [shape=box label=\"⭕\" width=1.2 height=1.2 style=\"rounded,filled\" fillcolor=white fontname=\"Inter, sans-serif\" margin=\"0.2,0.1\"]\n"

        for child in self.children.values():
            output += f"n{self.node_id} -> n{child.node_id}\n"
            output += child.to_graphviz_node(show_token_id=show_token_id, show_log_prob=show_log_prob, show_gen_count=show_gen_count, show_message=show_message)

        if self.node_id > 0 and len(self.children) == 0 and show_message and self.last_message is not None:
            print(f"show_message = {show_message}")
            # Darken the parent node's color for better readability
            darker_color = self._darken_color(fill_color)

            # Check if this node's gen_count is in top 2
            is_top_2 = self.gen_count in TokenTree.top_2_gen_counts
            font_name = "Inter-Bold, sans-serif" if is_top_2 else "Inter, sans-serif"

            # Get the highest gen_count from top_2_gen_counts
            is_highest = False
            if TokenTree.top_2_gen_counts:
                highest_count = max(TokenTree.top_2_gen_counts)
                is_highest = self.gen_count == highest_count

            # Increase font size by 1px for the highest gen_count
            font_size = "13" if is_highest else "12"

            output += f"n{self.node_id} -> message{self.node_id}\n"
            output += f"message{self.node_id} [label=\"{textwrap.fill(self.last_message, 40)}\" style=filled fillcolor=white fontcolor=\"{darker_color}\" fontname=\"{font_name}\" fontsize=\"{font_size}\" margin=\"0.2,0.1\"]\n"

        return output

    def to_graphviz(self, show_token_id=True, show_log_prob=True, show_gen_count=True, show_message=True, top_down_tree=False):
        print(f"to_graphviz show_token_id = {show_token_id}")
        # First collect gen_counts to find top 3
        self._collect_gen_counts()
        # Then propagate colors from children to parents
        self._propagate_colors()

        edge_color = "#94a3b8"  # slate-400
        return f"""
        digraph "Token Tree" {{
            rankdir={"TB" if top_down_tree else "LR"};
            bgcolor=transparent;
            node [shape=rectangle ordering=out style="rounded,filled" fillcolor=white color=white];
            edge [color="{edge_color}" penwidth=1.2 arrowsize=0.7];
            {self.to_graphviz_node(show_token_id=show_token_id, show_log_prob=show_log_prob, show_gen_count=show_gen_count, show_message=show_message)}
        }}
        """

