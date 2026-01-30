import requests
from bs4 import BeautifulSoup
import re


url = "https://www.emol.com/"
response = requests.get(url)
data = BeautifulSoup(response.text, "html.parser")
body = data.body
form = body.find('form')
titles = {}
for div in form.find_all('div', {'id': re.compile(r'ucHomePage')}):
    for h in div.find_all('h3'):
        titles[h.a['href'].split('/')[6]] = {
            "title": h.text.strip(),
            "link": h.a['href'],
            "date": h.a['href'].split('/')[3] + "/" + h.a['href'].split('/')[4] + "/" + h.a['href'].split('/')[5]
        }

for k,v in sorted(titles.items()):
    print(f"{k} {v}")
