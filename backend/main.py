from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Any

app = FastAPI()

# Must be added before any routes
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Accept"],
)


class PipelineData(BaseModel):
    nodes: List[Any]
    edges: List[Any]


def is_dag(nodes: list, edges: list) -> bool:
    ids = {n["id"] for n in nodes}
    graph = {id: [] for id in ids}

    for edge in edges:
        src, tgt = edge.get("source"), edge.get("target")
        if src in graph and tgt in graph:
            graph[src].append(tgt)

    visited, in_stack = set(), set()

    def has_cycle(node):
        visited.add(node)
        in_stack.add(node)
        for neighbour in graph.get(node, []):
            if neighbour not in visited:
                if has_cycle(neighbour):
                    return True
            elif neighbour in in_stack:
                return True
        in_stack.discard(node)
        return False

    for node in ids:
        if node not in visited:
            if has_cycle(node):
                return False

    return True


@app.get("/")
def read_root():
    return {"message": "Backend running successfully"}


@app.post("/pipelines/parse")
def parse_pipeline(data: PipelineData):
    num_nodes = len(data.nodes)
    num_edges = len(data.edges)
    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag(data.nodes, data.edges),
    }
