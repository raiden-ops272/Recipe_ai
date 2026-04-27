from flask import Flask, render_template, send_from_directory
import os

app = Flask(__name__)


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/recipes')
def recipes():
    return render_template('recipes.html')


@app.route('/recipe/<int:recipe_id>')
def recipe_detail(recipe_id):
    return render_template('recipe-detail.html', recipe_id=recipe_id)


@app.route('/ingredients')
def ingredients():
    return render_template('ingredients.html')


@app.route('/meal-planner')
def meal_planner():
    return render_template('meal-planner.html')


@app.route('/generated-recipe')
def generated_recipe():
    return render_template('generated-recipe.html')


@app.route('/static/<path:filename>')
def serve_static(filename):
    return send_from_directory('static', filename)


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
