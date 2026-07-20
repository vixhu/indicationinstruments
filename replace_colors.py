import os, re
import codecs

colors_to_replace = [
    (re.compile(r'#67fcf1', re.IGNORECASE), '#C6203F'),
    (re.compile(r'#008c87', re.IGNORECASE), '#C6203F'),
    (re.compile(r'#4d65ff', re.IGNORECASE), '#C6203F'),
    (re.compile(r'var\(--_primitives---opacity--c-blue-500\)', re.IGNORECASE), '#C6203F')
]

dir_to_scan = r'c:\Users\V\OneDrive\Desktop\indication-new\src'

for root, dirs, files in os.walk(dir_to_scan):
    for f in files:
        if f.endswith(('.tsx', '.ts', '.css', '.js', '.jsx')):
            filepath = os.path.join(root, f)
            try:
                content = codecs.open(filepath, 'r', encoding='utf-8').read()
                original_content = content
                for regex, replacement in colors_to_replace:
                    content = regex.sub(replacement, content)
                
                if content != original_content:
                    with codecs.open(filepath, 'w', encoding='utf-8') as file:
                        file.write(content)
                    print(f'Updated {filepath}')
            except Exception as e:
                print(f"Failed processing {filepath}: {e}")

print("Replacement complete.")
