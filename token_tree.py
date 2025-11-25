import textwrap

class TokenTree:
    # Keep track of a global incrementing node id
    next_node_id = 0
    max_gen_count = 1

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
            output += f"n{self.node_id} -> message{self.node_id}\n"
            output += f"message{self.node_id} [label=\"{textwrap.fill(self.last_message, 40)}\" style=filled fillcolor=white fontname=\"Inter, sans-serif\" margin=\"0.2,0.1\"]\n"

        return output

    def to_graphviz(self, show_token_id=True, show_log_prob=True, show_gen_count=True, show_message=True, top_down_tree=False):
        print(f"to_graphviz show_token_id = {show_token_id}")
        # First propagate colors from children to parents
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

