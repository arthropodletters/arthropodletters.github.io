# Arthropod Letters — starter website

## What is included
- Static GitHub Pages homepage
- Articles list loaded from `articles.json`
- Submission landing page with Google Forms placeholders
- About and starter editorial policies pages
- Placeholder SVG logo

## 1. Create GitHub Organization and repository
Create a GitHub Organization named `ArthropodLetters`, then create a **public** repository named exactly:
`arthropodletters.github.io`

Upload all files and folders in this package to the repository root.

## 2. Enable GitHub Pages
Repository → Settings → Pages → Build and deployment:
- Source: Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`
Save. The site should appear at https://arthropodletters.github.io/ after deployment.

GitHub Free supports Pages for public repositories, including organization sites.

## 3. Configure submission
Create a Google Form with fields such as:
- Manuscript title
- Abstract
- Keywords
- Corresponding author name and email
- All authors and affiliations
- Manuscript category
- Ethics / permits statement
- Prior dissemination and journal-submission disclosure
- Confirmation that all authors approve public posting
- File upload: manuscript (DOCX preferred; PDF optional)
- Optional supplementary files

For file-upload questions, Google requires submitters to sign in to a Google Account. In the Form, choose Send → link / embed HTML, then replace:
- `YOUR_GOOGLE_FORM_URL` in `submit.html`
- `YOUR_GOOGLE_FORM_EMBED_URL` in the iframe `src` (use the URL ending in `/viewform?embedded=true`)

Replace `YOUR_EDITORIAL_EMAIL` everywhere with your editorial contact email.

## 4. Publish an article
1. Screen and format the manuscript.
2. Create the final PDF.
3. Upload PDF (and any permitted supplementary files) to Zenodo.
4. Complete metadata and publish. Zenodo assigns a DOI on publication; you can also reserve a DOI before publication.
5. Copy the DOI URL and direct PDF file URL from the Zenodo record.
6. Add one object to `articles.json` using this example:

```json
{
  "articles": [
    {
      "article_number": "Vol. 1 (2026), Article 001",
      "date": "2026-12-15",
      "title": "Example title about an arthropod",
      "authors": ["A. Author", "B. Author"],
      "abstract": "A concise abstract for the article.",
      "keywords": ["taxonomy", "Coleoptera", "phylogeny"],
      "doi": "10.5281/zenodo.0000000",
      "doi_url": "https://doi.org/10.5281/zenodo.0000000",
      "pdf_url": "https://zenodo.org/records/0000000/files/example.pdf?download=1"
    }
  ]
}
```
Use the exact PDF URL shown by Zenodo for the uploaded file. Do not guess the record ID or filename. Commit the updated JSON file; the article will appear on the homepage.

## 5. Important notes
- Do not upload unpublished submissions or private reviewer correspondence to this public repository.
- GitHub Pages is a static site; the included form page does not itself receive or store manuscripts. Google Forms is the external intake service.
- Google Forms file uploads require Google sign-in. For authors who cannot use Google, provide the editorial email alternative.
- Zenodo is the archival record and DOI destination. Test the exact PDF link in a private/incognito browser before adding it.
- These policy texts are starter drafts, not legal advice. Decide whether this is a preprint platform or a peer-reviewed journal before claiming journal status.
