from pypdf import PdfReader


def extract_text(file) -> str:
    """
    Extracts text from a PDF file object.
    """

    reader = PdfReader(file)
    text = ""

    for page in reader.pages:
        page_text = page.extract_text()
        if page_text:
            text += page_text + " "

    return text.strip()
