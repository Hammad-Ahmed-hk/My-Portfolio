# Hammad Ahmed: Portfolio Website

My personal portfolio site: a single-page site about me, my skills and my projects in AI, machine learning and software engineering.

**Live site:** https://hammad-ahmed-hk.github.io/My-Portfolio/

## Sections

- **Hero:** introduction and links to GitHub, LinkedIn and Twitter
- **About:** background and interests
- **Technical skills:** languages, ML and data science, frameworks and tools
- **Journey:** timeline of my path so far
- **Featured projects:** project cards with short descriptions
- **Contact:** email form and social links

## Projects shown on the site

| Project | Code |
|---|---|
| YOLOv8 Object Detection | [yolov8-object-detection](https://github.com/Hammad-Ahmed-hk/yolov8-object-detection) |
| Sign Language Recognition | [Sign-Language-Recognition](https://github.com/Hammad-Ahmed-hk/Sign-Language-Recognition) |
| CineRead: Sentiment Analysis | [RNN-IMDB-Sentiment-Analysis](https://github.com/Hammad-Ahmed-hk/RNN-IMDB-Sentiment-Analysis) |
| BirdCLEF+ 2026 (Kaggle) | [DeepLearning](https://github.com/Hammad-Ahmed-hk/DeepLearning) |
| Fraud Shield | [credit-card-fraud-detection](https://github.com/Hammad-Ahmed-hk/credit-card-fraud-detection) |
| House Price Prediction | [House_Price_Prediction_model](https://github.com/Hammad-Ahmed-hk/House_Price_Prediction_model) |

Every card links to a real repository, and the figures quoted match each project's README.

## More of my work on GitHub

| Area | Repositories |
|---|---|
| Computer vision | [Sign-Language-Recognition](https://github.com/Hammad-Ahmed-hk/Sign-Language-Recognition), [yolov8-object-detection](https://github.com/Hammad-Ahmed-hk/yolov8-object-detection) |
| NLP and deep learning | [RNN-IMDB-Sentiment-Analysis](https://github.com/Hammad-Ahmed-hk/RNN-IMDB-Sentiment-Analysis), [DeepLearning](https://github.com/Hammad-Ahmed-hk/DeepLearning) |
| Machine learning apps | [credit-card-fraud-detection](https://github.com/Hammad-Ahmed-hk/credit-card-fraud-detection), [Police-Stop-Predictor](https://github.com/Hammad-Ahmed-hk/Police-Stop-Predictor), [Wild_Life_Span](https://github.com/Hammad-Ahmed-hk/Wild_Life_Span) |
| Data structures in C++ | [Dsa-with-cpp](https://github.com/Hammad-Ahmed-hk/Dsa-with-cpp) |

## Tech stack

HTML5, [Tailwind CSS](https://tailwindcss.com/) (pre-built, no CDN script in production), JavaScript, [AOS](https://michalsnik.github.io/aos/) scroll animations, Font Awesome icons.

## Run locally

The compiled stylesheet (`assets/tailwind.css`) is committed, so the site works as-is. Clone the repo and open `index.html`, or serve it:

```bash
git clone https://github.com/Hammad-Ahmed-hk/My-Portfolio.git
cd My-Portfolio
python -m http.server 8000   # then visit http://localhost:8000
```

### Changing the design

If you add or change Tailwind classes in `index.html`, rebuild the stylesheet and commit the result:

```bash
npm install
npm run build:css    # or: npm run watch:css
```

## Notes

- The contact form opens the visitor's email app with the message pre-filled. The site is static, so nothing is sent from the page itself.
- The profile photo is served as an optimised WebP (`Madoo.webp`).

## Deployment

Hosted with GitHub Pages at the live URL above.

## Author

Hammad Ahmed, [@Hammad-Ahmed-hk](https://github.com/Hammad-Ahmed-hk)
