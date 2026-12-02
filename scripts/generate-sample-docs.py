"""Generates the clearly marked SAMPLE certificate PDFs in /public/docs.

Run from the project root:  python3 scripts/generate-sample-docs.py
Replace these files with the client's real certificates before launch
(keep the same file names, or update /data/quality.ts).
"""
import os

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "docs")
FOREST, GOLD, MUTED = HexColor("#0B4A26"), HexColor("#C9A227"), HexColor("#5C6B60")
W, H = A4


def frame(c, title, subtitle):
    c.setStrokeColor(GOLD)
    c.setLineWidth(3)
    c.rect(28, 28, W - 56, H - 56)
    c.setLineWidth(0.8)
    c.rect(36, 36, W - 72, H - 72)
    c.setFillColor(FOREST)
    c.setFont("Times-Bold", 24)
    c.drawCentredString(W / 2, H - 100, "RR OVERSEAS")
    c.setFont("Times-Italic", 12)
    c.setFillColor(MUTED)
    c.drawCentredString(W / 2, H - 118, "Beauty • Quality • Global Reach  —  Bhavnagar, Gujarat, India")
    c.setStrokeColor(GOLD)
    c.line(120, H - 132, W - 120, H - 132)
    c.setFillColor(FOREST)
    c.setFont("Times-Bold", 20)
    c.drawCentredString(W / 2, H - 175, title)
    c.setFont("Helvetica", 10)
    c.setFillColor(MUTED)
    c.drawCentredString(W / 2, H - 193, subtitle)
    # Watermark
    c.saveState()
    c.translate(W / 2, H / 2)
    c.rotate(35)
    c.setFillColor(HexColor("#C9A22733"))
    c.setFont("Helvetica-Bold", 90)
    c.drawCentredString(0, 0, "SAMPLE")
    c.restoreState()
    c.setFont("Helvetica-Oblique", 8)
    c.setFillColor(MUTED)
    c.drawCentredString(
        W / 2, 50, "Sample document for website demonstration only. Not a valid certificate."
    )


def rows(c, y, data, x1=80, x2=260):
    for k, v in data:
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(FOREST)
        c.drawString(x1, y, k)
        c.setFont("Helvetica", 10)
        c.setFillColor(HexColor("#1F2A22"))
        c.drawString(x2, y, v)
        y -= 20
    return y


def coa():
    c = canvas.Canvas(os.path.join(OUT, "sample-certificate-of-analysis.pdf"), pagesize=A4)
    c.setTitle("Sample Certificate of Analysis")
    frame(c, "Certificate of Analysis", "Product: WRAQAH Pure Aloe Vera Gel")
    y = rows(
        c,
        H - 240,
        [
            ("Batch No.", "WAG-2611-014"),
            ("Mfg. date", "Nov 2026"),
            ("Expiry date", "Oct 2028"),
            ("Pack size", "500 g Jar"),
        ],
    )
    y -= 16
    c.setFillColor(FOREST)
    c.rect(70, y - 4, W - 140, 22, fill=1, stroke=0)
    c.setFillColor(HexColor("#FFFFFF"))
    c.setFont("Helvetica-Bold", 10)
    for x, t in ((80, "Parameter"), (270, "Specification"), (430, "Result")):
        c.drawString(x, y + 3, t)
    tests = [
        ("Appearance", "Clear to translucent gel", "Complies"),
        ("pH (10% solution)", "4.5 – 6.0", "5.2"),
        ("Viscosity (cps)", "8,000 – 14,000", "11,200"),
        ("Total microbial count", "< 1,000 CFU/g", "< 10 CFU/g"),
        ("Yeast & mould", "< 100 CFU/g", "< 10 CFU/g"),
        ("E. coli / S. aureus", "Absent / g", "Absent"),
        ("Lead (Pb)", "< 10 ppm", "< 1 ppm"),
        ("Arsenic (As)", "< 2 ppm", "< 0.5 ppm"),
    ]
    c.setFont("Helvetica", 10)
    for i, (a, b, r) in enumerate(tests):
        y -= 22
        if i % 2 == 0:
            c.setFillColor(HexColor("#F3F8E2"))
            c.rect(70, y - 6, W - 140, 22, fill=1, stroke=0)
        c.setFillColor(HexColor("#1F2A22"))
        c.drawString(80, y, a)
        c.drawString(270, y, b)
        c.drawString(430, y, r)
    c.setFont("Helvetica-Bold", 11)
    c.setFillColor(FOREST)
    c.drawString(80, y - 50, "Conclusion: The batch complies with specification and is released.")
    c.setFont("Helvetica", 10)
    c.drawString(80, y - 110, "_____________________")
    c.drawString(80, y - 125, "Head of Quality")
    c.save()


def certificate(filename, title, standard, scope, issuer):
    c = canvas.Canvas(os.path.join(OUT, filename), pagesize=A4)
    c.setTitle(f"Sample {title}")
    frame(c, title, standard)
    c.setFont("Times-Roman", 13)
    c.setFillColor(HexColor("#1F2A22"))
    c.drawCentredString(W / 2, H - 260, "This is to certify that the management system of")
    c.setFont("Times-Bold", 18)
    c.setFillColor(FOREST)
    c.drawCentredString(W / 2, H - 292, "RR OVERSEAS")
    c.setFont("Times-Roman", 12)
    c.setFillColor(HexColor("#1F2A22"))
    c.drawCentredString(W / 2, H - 312, "Plot 24, GIDC Industrial Estate, Chitra, Bhavnagar 364004, Gujarat, India")
    c.drawCentredString(W / 2, H - 350, "has been assessed and found to comply with the requirements of")
    c.setFont("Times-Bold", 14)
    c.drawCentredString(W / 2, H - 375, standard)
    c.setFont("Times-Roman", 12)
    c.drawCentredString(W / 2, H - 410, "for the following scope:")
    c.setFont("Times-Italic", 12)
    c.drawCentredString(W / 2, H - 430, scope)
    rows(
        c,
        H - 500,
        [
            ("Certificate No.", "SAMPLE-0000-2026"),
            ("Issue date", "01 Jan 2026"),
            ("Valid until", "31 Dec 2028"),
            ("Issued by", issuer),
        ],
        x1=150,
        x2=290,
    )
    c.save()


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    coa()
    certificate(
        "sample-gmp-certificate.pdf",
        "GMP Certificate",
        "Good Manufacturing Practices (Cosmetics)",
        "Manufacture of herbal cosmetic gels, powders and liquids",
        "State FDA, Gujarat (sample)",
    )
    certificate(
        "sample-iso-9001-certificate.pdf",
        "ISO 9001:2015 Certificate",
        "ISO 9001:2015 Quality Management System",
        "Sourcing, manufacture and export of herbal beauty-care products",
        "Accredited Certification Body (sample)",
    )
    print("done")
