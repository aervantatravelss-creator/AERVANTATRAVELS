import glob, re

logo_snippet = '''      <!-- Company Brand Logo (Only logo, no text, no border) -->
      <a href="index.html" class="brand-logo" aria-label="AERVANTA TRAVELS">
        <img src="images/logo.png" alt="AERVANTA TRAVELS" class="brand-logo-img">
      </a>'''

pattern_brand = re.compile(r'<a\s+href=[\'"]index\.html[\'"]\s+class=[\'"]brand-logo[\'"][\s\S]*?</a>')
pattern_topbar = re.compile(r'<!--\s*=*\s*TOP BAR[\s\S]*?<!--\s*=*\s*1\.\s*NAVBAR', re.IGNORECASE)
pattern_topbar_simple = re.compile(r'<!--\s*Top Bar\s*-->[\s\S]*?<!--\s*Navbar\s*-->', re.IGNORECASE)

for fname in sorted(glob.glob('*.html')):
    with open(fname, 'r', encoding='utf-8') as f:
        content = f.read()

    orig = content
    # Replace brand logo
    if pattern_brand.search(content):
        content = pattern_brand.sub(logo_snippet, content)
    
    # Remove topbar in index.html
    if '<!-- =========================================================================\n       TOP BAR' in content:
        content = re.sub(r'<!-- =========================================================================\s*TOP BAR[\s\S]*?<!-- =========================================================================\s*1\. NAVBAR', '<!-- =========================================================================\n       1. NAVBAR', content)
    
    # Remove topbar in secondary pages
    content = pattern_topbar_simple.sub('<!-- Navbar -->', content)

    if orig != content:
        with open(fname, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f'Updated {fname}')
    else:
        print(f'No changes for {fname}')
