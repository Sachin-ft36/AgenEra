import json
import os

log_path = r"C:\Users\hp\.gemini\antigravity-ide\brain\ade032e8-e01a-4d9f-980d-b9a2ef664231\.system_generated\logs\transcript.jsonl"
edits = []

with open(log_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            data = json.loads(line.strip())
            if "tool_calls" in data:
                for tc in data["tool_calls"]:
                    if tc["name"] in ["replace_file_content", "multi_replace_file_content"]:
                        args = tc.get("args", {})
                        if "ContentArea.tsx" in str(args.get("TargetFile", "")):
                            chunks = []
                            if tc["name"] == "replace_file_content":
                                chunks.append({
                                    "TargetContent": args.get("TargetContent", ""),
                                    "ReplacementContent": args.get("ReplacementContent", "")
                                })
                            else:
                                chunks = args.get("ReplacementChunks", [])
                                if isinstance(chunks, str):
                                    chunks = json.loads(chunks)
                            
                            if chunks:
                                edits.append({
                                    "step": data.get("step_index"),
                                    "chunks": chunks
                                })
        except:
            pass

# Output the patches to patch.json so we can review them
with open("patches.json", "w", encoding="utf-8") as f:
    json.dump(edits, f, indent=2)

print(f"Extracted {len(edits)} edit steps.")
