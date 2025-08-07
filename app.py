from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Sample data for brands and products
BRANDS_DATA = {
    'home-suite': {
        'name': 'Home Suite',
        'icon': '🏠',
        'tagline': 'Family Furniture for Generations',
        'description': 'A Home Suite home lasts for generations. From buying your first pieces of furniture to preparing new additions, we celebrate every chapter with you through our wide variety of furnishings aimed at being all you need for the Filipino family\'s home.',
        'categories': ['Beds', 'Dining Sets', 'Living Room', 'Storage'],
        'color': '#7c3aed',
        'established': '1983',
        'specialties': ['Metal-tube furniture', 'Family-oriented designs', 'Durable construction']
    },
    'anthro': {
        'name': 'Anthro Office Systems',
        'icon': '💼',
        'tagline': 'Professional Workspace Solutions',
        'description': 'Anthro Office Systems continues to pave the way for workspace architecture and development, constructing dynamic and powerful environments built on the principles of professional elegance and flexible design.',
        'categories': ['Office Chairs', 'Desks', 'Filing Cabinets', 'Conference Tables'],
        'color': '#2c5282',
        'established': '1983',
        'specialties': ['Ergonomic design', 'Professional aesthetics', 'Workspace optimization']
    },
    'espacio': {
        'name': 'Espacio',
        'icon': '📐',
        'tagline': 'Smart Space Solutions',
        'description': 'Through Espacio, we move to the city in style by providing intuitive and refined solutions for limited spaces. For us, size doesn\'t matter. We love any excuse to find the perfect fit.',
        'categories': ['Sofa Beds', 'Folding Tables', 'Multi-purpose Storage', 'Compact Dining'],
        'color': '#48bb78',
        'established': '1983',
        'specialties': ['Space-saving designs', 'Urban living solutions', 'Multi-functional furniture']
    },
    'furnicon': {
        'name': 'Furnicon',
        'icon': '🏨',
        'tagline': 'Commercial Furniture Excellence',
        'description': 'Furnicon is the brand of choice for the most memorable establishments. Reliable, eye-catching and versatile, we are committed to designing furniture that creates extraordinary experiences.',
        'categories': ['Hotel Furniture', 'Restaurant Seating', 'Commercial Tables', 'Lobby Furniture'],
        'color': '#dc2626',
        'established': '1983',
        'specialties': ['Commercial-grade durability', 'Hospitality design', 'High-traffic solutions']
    },
    'giant-carrier': {
        'name': 'Giant Carrier',
        'icon': '👶',
        'tagline': 'Family Solutions You Can Trust',
        'description': 'High quality, affordable and long-lasting, Giant Carrier partners with moms and dads who need practical and trustworthy solutions for their parenting needs. From our baby to yours, play, travel and grow at ease with Giant Carrier.',
        'categories': ['Storage Racks', 'Transport Carts', 'Industrial Shelving', 'Warehouse Solutions'],
        'color': '#f59e0b',
        'established': '1983',
        'specialties': ['Family-friendly design', 'Safety-first approach', 'Practical solutions']
    }
}

PRODUCT_CATEGORIES = {
    'beds': 'Comfortable sleeping solutions for every bedroom',
    'dining': 'Tables and chairs for family meals and gatherings',
    'sala': 'Living room furniture sets for relaxation and entertainment',
    'sofa-beds': 'Multi-functional seating and sleeping solutions',
    'home-accessories': 'Decorative and functional items for your home',
    'office-furniture': 'Professional workspace solutions for productivity'
}

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/brands')
def brands():
    return render_template('brands.html', brands=BRANDS_DATA)

@app.route('/brands/<brand_id>')
def brand_detail(brand_id):
    brand = BRANDS_DATA.get(brand_id)
    if not brand:
        return "Brand not found", 404
    return render_template('brand_detail.html', brand=brand, brand_id=brand_id)

@app.route('/products')
def products():
    return render_template('products.html', categories=PRODUCT_CATEGORIES)

@app.route('/products/<category>')
def product_category(category):
    if category not in PRODUCT_CATEGORIES:
        return "Category not found", 404
    return render_template('product_category.html',
                         category=category,
                         description=PRODUCT_CATEGORIES[category])

@app.route('/promotions')
def promotions():
    return render_template('promotions.html')

@app.route('/events')
def events():
    return render_template('events.html')

@app.route('/social-media')
def social_media():
    return render_template('social_media.html')

@app.route('/contact')
def contact():
    return render_template('contact.html')

@app.route('/careers')
def careers():
    return render_template('careers.html')

@app.route('/api/contact', methods=['POST'])
def contact_form():
    data = request.get_json()
    # In a real application, you would save this to a database or send an email
    response = {
        'message': f'Thank you {data.get("name", "")}, your message has been received!',
        'status': 'success'
    }
    return jsonify(response)

@app.route('/api/brands')
def api_brands():
    return jsonify(BRANDS_DATA)

@app.route('/api/products')
def api_products():
    return jsonify(PRODUCT_CATEGORIES)

# Service Worker route for performance optimization
@app.route('/sw.js')
def service_worker():
    return app.send_static_file('sw.js')

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
