#!/usr/bin/env python
import argparse
import flask
from flask import request, render_template, Blueprint, Flask
import html
import base64
import os
from token_tree_builder import TokenTreeBuilder
from dotenv import load_dotenv

load_dotenv()

# MODEL = "gpt-3.5-turbo"
MODEL = "gpt-4o-mini"
MAXIMUM_NUMBER_OF_RUNS = 100
MAXIMUM_MAX_TOKENS = 50
MAXIMUM_TOP_LOGPROBS = 10
MAXIMUM_PROMPT_SIZE = 500
# BASE_PATH = os.environ.get("BASE_PATH", "/project/ttv")
BASE_PATH = "/project/ttv"

app = Blueprint("app", __name__, template_folder="templates", static_folder="static")

@app.route("/", methods=["GET"])
def index():
    number_of_runs = int(request.args.get("number_of_runs", 50))
    if number_of_runs > MAXIMUM_NUMBER_OF_RUNS:
        number_of_runs = MAXIMUM_NUMBER_OF_RUNS

    max_tokens = int(request.args.get("max_tokens", 10))
    if max_tokens > MAXIMUM_MAX_TOKENS:
        max_tokens = MAXIMUM_MAX_TOKENS

    top_logprobs = int(request.args.get("top_logprobs", 0))
    if top_logprobs > MAXIMUM_TOP_LOGPROBS:
        top_logprobs = MAXIMUM_TOP_LOGPROBS

    show_token_id = bool(request.args.get("show_token_id") == "true")
    show_log_prob = bool(request.args.get("show_log_prob") == "true")
    show_gen_count = request.args.get("show_gen_count") is not None if request.args else True
    if request.args:
        show_message = bool(request.args.get("show_message") == "true")
    else:
        show_message = True
    top_down_tree = bool(request.args.get("top_down_tree") == "true")
    seed = int(request.args.get("seed", -1))

    prompt = html.escape(request.args.get(
        "prompt",
        "Once upon a time there was a kitten named "
    ))
    prompt = prompt[:MAXIMUM_PROMPT_SIZE]

    print(f"token_tree_builder.run({prompt}, model={MODEL}, n={number_of_runs}, max_tokens={max_tokens}, top_logprobs={top_logprobs}, seed={seed})")
    
    encoded_graphviz = ""
    error_message = None
    if request.args: # Only generate if there are args (avoid auto-gen on first load if preferred, or generate default)
         # Actually, the original app generates on load with defaults.
         pass
    
    # We always generate for now to match the demo
    try:
        token_tree_builder = TokenTreeBuilder()
        tree = token_tree_builder.run(prompt, model=MODEL, n=number_of_runs, max_tokens=max_tokens, top_logprobs=top_logprobs, seed=seed)
        
        print(f"in app show_token_id = {show_token_id}")
        graphviz = tree.to_graphviz(show_token_id=show_token_id, show_log_prob=show_log_prob, show_gen_count=show_gen_count, show_message=show_message, top_down_tree=top_down_tree)
        # print(graphviz)
        encoded_graphviz = base64.b64encode(graphviz.encode('utf-8')).decode('utf-8')
        # print(encoded_graphviz)
    except Exception as e:
        print(f"Error generating tree: {e}")
        error_message = str(e)
        # In a real app we might want to show an error message

    return render_template(
        "index.html",
        BASE_PATH=BASE_PATH,
        MODEL=MODEL,
        prompt=prompt,
        number_of_runs=number_of_runs,
        max_tokens=max_tokens,
        top_logprobs=top_logprobs,
        seed=seed,
        show_token_id=show_token_id,
        show_log_prob=show_log_prob,
        show_gen_count=show_gen_count,
        show_message=show_message,
        top_down_tree=top_down_tree,
        encoded_graphviz=encoded_graphviz,
        error_message=error_message,
        MAXIMUM_NUMBER_OF_RUNS=MAXIMUM_NUMBER_OF_RUNS,
        MAXIMUM_MAX_TOKENS=MAXIMUM_MAX_TOKENS,
        MAXIMUM_TOP_LOGPROBS=MAXIMUM_TOP_LOGPROBS,
        MAXIMUM_PROMPT_SIZE=MAXIMUM_PROMPT_SIZE,
    )

real_app = Flask(__name__)
real_app.register_blueprint(app, url_prefix=BASE_PATH)

def start_server():
    print(f"DEBUG: BASE_PATH is '{BASE_PATH}'")
    print(f"DEBUG: URL Rules:\n{real_app.url_map}")
    if not os.environ.get("OPENAI_API_KEY"):
        print("WARNING: OPENAI_API_KEY is not set!")
    real_app.run(host="0.0.0.0", port=4173, debug=True)

def run_one_off():
    token_tree_builder = TokenTreeBuilder()
    tree = token_tree_builder.run("Once upon a time there was a kitten named...", model="gpt-3.5-turbo", n=20, max_tokens=10, top_logprobs=10)
    print(tree.to_graphviz())

def main():
    parser = argparse.ArgumentParser(description="Token Tree Generator")
    parser.add_argument('-s', '--server', action='store_true', help='Start the server')
    args = parser.parse_args()

    # Default to server if no args provided for convenience in this context
    # But stick to the original logic: if args.server is true.
    # Actually, let's make it start server by default if no args, or just follow the instructions.
    # The user rule says "run preview" which implies running the server.
    
    if args.server:
        start_server()
    else:
        # If no arguments, maybe just print help or run one off? 
        # The original code runs one off.
        # I'll default to server if called without args for easier usage in this env, 
        # OR just follow the pattern. 
        # I will change main to default to server if no args are passed, or just use -s in the run command.
        if not any(vars(args).values()):
             start_server()
        else:
             run_one_off()

if __name__ == "__main__":
    main()

