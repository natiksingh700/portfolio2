from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

def create_resume(output_path):
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=36,
        leftMargin=36,
        topMargin=32,
        bottomMargin=32
    )

    primary_color = colors.HexColor("#0f4c81")
    text_dark = colors.HexColor("#222222")
    gray_color = colors.HexColor("#555555")
    line_color = colors.HexColor("#0f4c81")

    styles = getSampleStyleSheet()

    name_style = ParagraphStyle(
        'Name',
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=22,
        textColor=primary_color,
        spaceAfter=3
    )

    contact_style = ParagraphStyle(
        'Contact',
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=gray_color,
        spaceAfter=8
    )

    sec_hdr_style = ParagraphStyle(
        'SectionHeader',
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13,
        textColor=primary_color,
        spaceBefore=7,
        spaceAfter=3,
        textTransform='uppercase'
    )

    title_style = ParagraphStyle(
        'ItemTitle',
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=12,
        textColor=text_dark
    )

    sub_style = ParagraphStyle(
        'ItemSub',
        fontName='Helvetica-Oblique',
        fontSize=8.5,
        leading=11,
        textColor=gray_color
    )

    body_style = ParagraphStyle(
        'Body',
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=text_dark
    )

    bullet_style = ParagraphStyle(
        'Bullet',
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=text_dark,
        leftIndent=8
    )

    story = []

    # Header
    story.append(Paragraph("Naitik Singh", name_style))
    story.append(Paragraph("Mathura, Uttar Pradesh | Near Navada Chauraha | +91 7300746351 | natiksingh700@gmail.com | github.com/natiksingh700", contact_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=line_color, spaceAfter=8, spaceBefore=0))

    left_flowables = []
    right_flowables = []

    # --- LEFT COLUMN ---
    left_flowables.append(Paragraph("PROFESSIONAL SUMMARY", sec_hdr_style))
    left_flowables.append(HRFlowable(width="100%", thickness=0.8, color=line_color, spaceAfter=4, spaceBefore=1))
    left_flowables.append(Paragraph("Motivated B.Tech Computer Science (AI & ML) student at GLA University with practical exposure to Artificial Intelligence, Machine Learning, Generative AI and web development. Interested in building real-world technology solutions and strengthening software and AI skills through hands-on projects.", body_style))
    left_flowables.append(Spacer(1, 6))

    left_flowables.append(Paragraph("TECHNICAL SKILLS", sec_hdr_style))
    left_flowables.append(HRFlowable(width="100%", thickness=0.8, color=line_color, spaceAfter=4, spaceBefore=1))
    left_flowables.append(Paragraph("<b>Programming:</b> Python | Java | C/C++ | JavaScript", body_style))
    left_flowables.append(Paragraph("<b>Web:</b> HTML | CSS | React | Tailwind CSS | Node.js", body_style))
    left_flowables.append(Paragraph("<b>AI/ML:</b> Machine Learning | Generative AI | AI Agents | NLP", body_style))
    left_flowables.append(Paragraph("<b>Database:</b> MySQL | PostgreSQL | MongoDB", body_style))
    left_flowables.append(Paragraph("<b>Tools:</b> Git | GitHub | VS Code | Jupyter Notebook | Vercel | Netlify | Replit", body_style))
    left_flowables.append(Spacer(1, 6))

    left_flowables.append(Paragraph("PROJECTS", sec_hdr_style))
    left_flowables.append(HRFlowable(width="100%", thickness=0.8, color=line_color, spaceAfter=4, spaceBefore=1))
    left_flowables.append(Paragraph("<b>Result Generator Portal</b>", title_style))
    left_flowables.append(Paragraph("Developed a web-based result-generation portal for schools with CSV import, result formatting, access-code based usage and export-oriented workflows.<br/><b>Technologies:</b> HTML, CSS, JavaScript, Node.js, PostgreSQL", body_style))
    left_flowables.append(Spacer(1, 4))
    left_flowables.append(Paragraph("<b>OTT Platform (PRIME STREAM)</b>", title_style))
    left_flowables.append(Paragraph("Developed an OTT-platform concept focused on content management and multi-language audio/content support with a database-backed architecture.<br/><b>Technologies:</b> React, Node.js, PostgreSQL/MongoDB, APIs, Vercel", body_style))
    left_flowables.append(Spacer(1, 6))

    left_flowables.append(Paragraph("EDUCATION", sec_hdr_style))
    left_flowables.append(HRFlowable(width="100%", thickness=0.8, color=line_color, spaceAfter=4, spaceBefore=1))
    left_flowables.append(Paragraph("<b>B.Tech – Computer Science & Engineering (AI & ML)</b>", title_style))
    left_flowables.append(Paragraph("GLA University, Mathura | 2025 – 2029 (Expected)<br/>Currently pursuing undergraduate studies.", body_style))
    left_flowables.append(Spacer(1, 6))

    left_flowables.append(Paragraph("STRENGTHS", sec_hdr_style))
    left_flowables.append(HRFlowable(width="100%", thickness=0.8, color=line_color, spaceAfter=4, spaceBefore=1))
    left_flowables.append(Paragraph("Problem Solving | Analytical Thinking | Creativity | Teamwork | Communication | Adaptability", body_style))

    # --- RIGHT COLUMN ---
    right_flowables.append(Paragraph("TRAINING & INTERNSHIP", sec_hdr_style))
    right_flowables.append(HRFlowable(width="100%", thickness=0.8, color=line_color, spaceAfter=4, spaceBefore=1))
    right_flowables.append(Paragraph("<b>AI/ML Summer Training & Internship – IIT Jammu</b>", title_style))
    right_flowables.append(Paragraph("Duration: 08 June 2026 – 20 July 2026 | 1.5 Months", sub_style))
    right_flowables.append(Paragraph("Hands-on training in AI, Machine Learning, Generative AI and Agentic AI. Worked with transformer-based NLP models and practical AI application development.<br/><b>Learning Highlights:</b> Fine-tuning transformer-based NLP models using Hugging Face and PyTorch; LLM fundamentals; Generative AI workflows; Semantic Search; practical AI projects.", body_style))
    right_flowables.append(Spacer(1, 6))

    right_flowables.append(Paragraph("IIT JAMMU HACKATHON", sec_hdr_style))
    right_flowables.append(HRFlowable(width="100%", thickness=0.8, color=line_color, spaceAfter=4, spaceBefore=1))
    right_flowables.append(Paragraph("<b>AI Hackathon – IIT Jammu</b>", title_style))
    right_flowables.append(Paragraph("Participated in an AI Hackathon at IIT Jammu and worked on an AI-powered Public Safety and Governance solution focused on real-world civic challenges.<br/><b>Focus:</b> AI-based problem solving | Public Safety | Governance | Real-world solution design", body_style))
    right_flowables.append(Spacer(1, 6))

    right_flowables.append(Paragraph("CERTIFICATIONS & LEARNING", sec_hdr_style))
    right_flowables.append(HRFlowable(width="100%", thickness=0.8, color=line_color, spaceAfter=4, spaceBefore=1))
    right_flowables.append(Paragraph("• Microsoft Azure Fundamentals (AZ-900)<br/>• Fundamentals of LLMs – Hugging Face<br/>• n8n Academy Learning Path<br/>• Claude AI Learning Path – Anthropic<br/>• Web Design & Development – Skill India / NSDC", bullet_style))
    right_flowables.append(Spacer(1, 6))

    right_flowables.append(Paragraph("CAREER OBJECTIVE", sec_hdr_style))
    right_flowables.append(HRFlowable(width="100%", thickness=0.8, color=line_color, spaceAfter=4, spaceBefore=1))
    right_flowables.append(Paragraph("To build a strong career in AI/ML and software development by applying computer science fundamentals to practical projects and contributing to impactful technology solutions.", body_style))
    right_flowables.append(Spacer(1, 6))

    right_flowables.append(Paragraph("LANGUAGES", sec_hdr_style))
    right_flowables.append(HRFlowable(width="100%", thickness=0.8, color=line_color, spaceAfter=4, spaceBefore=1))
    right_flowables.append(Paragraph("English | Hindi", body_style))

    col_table = Table(
        [[left_flowables, right_flowables]],
        colWidths=[265, 265]
    )
    col_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (0,0), 8),
        ('LEFTPADDING', (1,0), (1,0), 8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
    ]))

    story.append(col_table)
    doc.build(story)
    print("SUCCESS: resume.pdf created")

create_resume("resume.pdf")
