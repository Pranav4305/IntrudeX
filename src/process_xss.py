import re

raw_f = 'd:/Test - UI/wapt-platform/src/raw_data.txt'
page_f = 'd:/Test - UI/wapt-platform/src/app/learning/[topic]/page.js'

with open(raw_f, 'r', encoding='utf-8') as f:
    raw_text = f.read()

labs_updates = {}
current_title = None
current_solution = []

lines = raw_text.split('\n')
for i, line in enumerate(lines):
    if line.startswith('Step-by-step Solution:'):
        current_title = lines[i-1].strip()
        current_solution = []
    elif current_title is not None:
        if i+1 < len(lines) and lines[i+1].startswith('Step-by-step Solution:'):
            labs_updates[current_title] = '\\n\\n'.join(current_solution).strip()
            current_title = None
        else:
            # Add bolding to 'Step X:' if it exists at the start
            line = re.sub(r'^(Step \d+:)', r'**\1**', line)
            current_solution.append(line)

if current_title:
    labs_updates[current_title] = '\\n\\n'.join(current_solution).strip()

# We need to read page_f
with open(page_f, 'r', encoding='utf-8') as f:
    page_content = f.read()

for title, new_sol in labs_updates.items():
    if not title: continue
    
    # Escape quotes and backslashes properly
    # If the new solution has a literal string containing '\', it needs to be escaped.
    # It already has '\n\n' because of the join above. 
    # Actually wait. `\\n\\n` is two backslashes in python. 
    # Let's cleanly build the string
    # Replace any existing '\' with '\\' except for our '\\n'
    
    escaped_sol = new_sol.replace('\\', '\\\\').replace("'", "\\'")
    # but we joined with '\\n\\n', so the join became '\\\\n\\\\n' after the replace!
    # Let's fix that.
    escaped_sol = escaped_sol.replace('\\\\n', '\\n')
    
    title_escaped = re.escape(title)
    
    pattern = r"(title:\s*'" + title_escaped + r"',\s*difficulty:\s*'[^']+',\s*solution:\s*')([^'\\]*(?:\\.[^'\\]*)*)(')"
    
    def replacer(m):
        return m.group(1) + escaped_sol + m.group(3)
        
    page_content = re.sub(pattern, replacer, page_content, flags=re.DOTALL)

with open(page_f, 'w', encoding='utf-8') as f:
    f.write(page_content)
