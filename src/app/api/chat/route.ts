import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const query = message.toLowerCase().trim();
    let reply = "";

    // Welcome / Greetings
    if (
      query.includes("hello") ||
      query.includes("hi ") ||
      query === "hi" ||
      query.includes("hey") ||
      query.includes("greetings")
    ) {
      reply =
        "Hello! I am Jeevikaa's AI Twin. I can answer questions about her career, technical skills, projects, certifications, or how to contact her. What would you like to know?";
    }
    // Experience / Work
    else if (
      query.includes("experience") ||
      query.includes("work") ||
      query.includes("job") ||
      query.includes("career") ||
      query.includes("4i apps") ||
      query.includes("consultant")
    ) {
      reply =
        "Jeevikaa is a Technical Consultant at **4i apps solutions** (Chennai), where she has worked since June 2023. She progressed from Associate Technical Consultant to Senior Associate, and is currently a Technical Consultant. She specializes in backend integrations using Node.js and TypeScript, architecting REST API pipelines (reducing integration errors by 35%), and collaborating with cross-functional teams to integrate with Oracle Fusion Cloud.";
    }
    // Skills
    else if (
      query.includes("skills") ||
      query.includes("tech") ||
      query.includes("languages") ||
      query.includes("frameworks") ||
      query.includes("databases")
    ) {
      reply =
        "Jeevikaa has a strong full stack skill set:\n\n" +
        "• **Languages**: JavaScript, TypeScript, SQL\n" +
        "• **Frontend**: React.js, Next.js, Redux, Redux Toolkit\n" +
        "• **Backend**: Node.js, Express.js, Microservices, REST APIs\n" +
        "• **Databases**: MongoDB, Oracle Database, MySQL\n" +
        "• **DevOps & Cloud**: Docker, Oracle Cloud Infrastructure (OCI), Oracle Integration Cloud (OIC)\n" +
        "• **AI**: Generative AI & LLMs";
    }
    // Projects
    else if (
      query.includes("project") ||
      query.includes("rolex") ||
      query.includes("darwish") ||
      query.includes("migration") ||
      query.includes("archive") ||
      query.includes("sync")
    ) {
      reply =
        "Jeevikaa has led and contributed to several key enterprise projects:\n\n" +
        "1. **Oracle Fusion Cloud Integration (Darwish Holdings)**: Automated Excel data ingestion for 5000+ records using Node.js, TypeScript, and Oracle Integration Cloud.\n" +
        "2. **Rolex Wishlist (Darwish Holdings)**: Engineered an internal request and approval system for Rolex watches across retail stores, featuring a real-time CEO dashboard and RBAC.\n" +
        "3. **Archive Solutions (Data Migration)**: Built pipelines transferring historical records from Oracle SQL to MySQL utilizing OCI Object Storage.\n" +
        "4. **Online Test Application**: Developed a full-stack assessment platform using React, Node.js, Redux Toolkit, and MongoDB.\n" +
        "5. **Sync Application**: Optimized backend SQL services, increasing query speed by 40%.";
    }
    // Certifications
    else if (
      query.includes("certif") ||
      query.includes("license") ||
      query.includes("credentials") ||
      query.includes("claude") ||
      query.includes("anthropic")
    ) {
      reply =
        "Jeevikaa holds several professional certifications, including:\n" +
        "• **Node.js Developer Path** - MongoDB\n" +
        "• **Web Developer** - Verzeo\n" +
        "• **Claude Code in Action**\n" +
        "• **Anthropic AI Certifications**";
    }
    // Education
    else if (
      query.includes("education") ||
      query.includes("college") ||
      query.includes("degree") ||
      query.includes("university") ||
      query.includes("btech") ||
      query.includes("study")
    ) {
      reply =
        "Jeevikaa graduated with a **B.Tech in Information Technology** from **Sri Shakthi Institute of Engineering & Technology** (Coimbatore) in May 2023. She achieved a strong CGPA of **8.1/10** and completed an E-cart System project during her studies.";
    }
    // Contact / Hire
    else if (
      query.includes("contact") ||
      query.includes("email") ||
      query.includes("phone") ||
      query.includes("hire") ||
      query.includes("linkedin") ||
      query.includes("reach")
    ) {
      reply =
        "You can reach out to Jeevikaa through the following channels:\n\n" +
        "• **Email**: jeevikaashrikrishnan@gmail.com\n" +
        "• **Phone**: +91 9787452939\n" +
        "• **Location**: Coimbatore, India\n" +
        "• **LinkedIn**: [linkedin.com/in/jeevikaa-shri-g-n](https://www.linkedin.com/in/jeevikaa-shri-g-n-ba56141a9/)\n\n" +
        "Or simply use the contact form at the bottom of the page!";
    }
    // AI & LLMs specific
    else if (query.includes("ai") || query.includes("llm") || query.includes("gpt") || query.includes("claude")) {
      reply =
        "Jeevikaa is highly passionate about Generative AI & Large Language Models. She has completed **Anthropic AI Certifications** and the **Claude Code in Action** course. She has experience developing AI-powered workflows and integrations, and she built this custom Node.js chatbot to showcase how AI can be integrated into modern web apps!";
    }
    // Default Fallback
    else {
      reply =
        "I'm not sure I fully understand that question. Try asking me about:\n" +
        "• Her **experience** as a Technical Consultant\n" +
        "• Her core **skills** (React, Node, OCI)\n" +
        "• Details of her **projects** (like the Rolex Wishlist or Oracle Fusion Integration)\n" +
        "• Her **education** or **certifications**\n" +
        "• How to **contact** her";
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Failed to process message" }, { status: 500 });
  }
}
