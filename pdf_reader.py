"""
PDF Reader Utility
Extracts text from PDF files and saves as .txt
Usage: python pdf_reader.py <input.pdf> [output.txt]
"""
import sys
import pymupdf

def extract_text(pdf_path, output_path=None):
    doc = pymupdf.open(pdf_path)
    text = ""
    for page_num, page in enumerate(doc):
        text += f"\n{'='*60}\nPage {page_num + 1}\n{'='*60}\n"
        text += page.get_text()
    doc.close()
    
    if output_path is None:
        output_path = pdf_path.rsplit('.', 1)[0] + '.txt'
    
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(text)
    
    print(f"Extracted text saved to: {output_path}")
    return text

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python pdf_reader.py <input.pdf> [output.txt]")
        sys.exit(1)
    
    pdf_path = sys.argv[1]
    output_path = sys.argv[2] if len(sys.argv) > 2 else None
    extract_text(pdf_path, output_path)
