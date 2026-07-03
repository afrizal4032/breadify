from PIL import Image, ImageDraw, ImageFont
import os

OUTPUT_DIR = os.path.join('public', 'images', 'png')
os.makedirs(OUTPUT_DIR, exist_ok=True)

try:
    font = ImageFont.truetype('arial.ttf', 64)
except IOError:
    font = ImageFont.load_default()


def make_image(filename, text, size=(1200, 700), bg='#f7eddf', accent='#c46a31'):
    img = Image.new('RGB', size, bg)
    draw = ImageDraw.Draw(img)
    draw.rectangle([30, 30, size[0]-30, size[1]-30], outline=accent, width=16)

    if isinstance(text, str):
        lines = [text] if text else []
    else:
        lines = [line for line in text if line]

    total_height = 0
    line_sizes = []
    for line in lines:
        bbox = draw.textbbox((0, 0), line, font=font)
        w = bbox[2] - bbox[0]
        h = bbox[3] - bbox[1]
        line_sizes.append((w, h))
        total_height += h + 10
    if total_height:
        total_height -= 10
        current_y = (size[1] - total_height) // 2
        for line, (w, h) in zip(lines, line_sizes):
            draw.text(((size[0]-w)//2, current_y), line, fill='#4f2e14', font=font)
            current_y += h + 10

    path = os.path.join(OUTPUT_DIR, filename)
    img.save(path, 'PNG')
    print(f'Created {path}')

make_image('header-bg.png', '', size=(1600, 900), bg='#f4e0d4', accent='#d8b38c')
make_image('hero-image.png', '', size=(900, 700), bg='#e7d3bb', accent='#d3b08b')
make_image('slide-1.png', ['Promo Roti Manis', 'Diskon 20% untuk 3 item'], size=(1200, 520), bg='#f8e6da')
make_image('slide-2.png', ['Pastry Spesial', 'Segar setiap pagi'], size=(1200, 520), bg='#f5d8d0')
make_image('slide-3.png', ['Roti Gandum Sehat', 'Camilan sehat keluarga'], size=(1200, 520), bg='#f0e7d8')

products = [
    ('product-101.png', 'Roti Tawar Gandum'),
    ('product-102.png', 'Croissant Cokelat'),
    ('product-103.png', 'Donat Gulung Gula'),
    ('product-104.png', 'Roti Isi Keju'),
    ('product-105.png', 'Bolu Strawberry'),
    ('product-106.png', 'Roti Keju Pedas'),
    ('product-107.png', 'Pain au Chocolat'),
    ('product-108.png', 'Roti Kismis'),
    ('product-109.png', 'Baguette Mini'),
    ('product-201.png', 'French Baguette'),
    ('product-202.png', 'Roti Pisang Karamel'),
]
for filename, title in products:
    make_image(filename, [title], size=(800, 600), bg='#fff3ea')
