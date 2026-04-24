import re

f = 'd:/Test - UI/wapt-platform/src/app/learning/[topic]/page.js'
with open(f, 'r', encoding='utf-8') as file:
    content = file.read()

# The issue is literal newlines inside JS string literals: solution: '...'
# Let's fix lines where a single-quote starts after "solution: '" and ends before a new line "      }"
def fix_match(m):
    # inner text of the solution
    text = m.group(1)
    # replace physical newlines with "\\n"
    text = text.replace('\n', '\\n')
    # make sure single quotes inside the text are escaped, except if they're already escaped
    # we'll just re-escape them for safety? Actually, python's replace might double escape.
    # It's easier: just replace literal \n with \\n
    return "solution: '" + text + "'"

fixed_content = re.sub(r"solution:\s*'(.*?)'(?=\n\s*(?:},|\}(?!\s*,)))", fix_match, content, flags=re.DOTALL)

with open(f, 'w', encoding='utf-8') as file:
    file.write(fixed_content)
