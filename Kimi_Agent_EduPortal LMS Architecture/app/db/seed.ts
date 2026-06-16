import "dotenv/config";
import { drizzle } from "drizzle-orm/mysql2";
import { courses, lectures, notes, announcements, messages } from "./schema";

const DATABASE_URL = process.env.DATABASE_URL || "";

async function seed() {
  const db = drizzle(DATABASE_URL, { mode: "planetscale" });
  console.log("Seeding database...");

  const courseData = [
    {
      title: "Data Structures & Algorithms",
      description: "Master fundamental data structures and algorithms essential for technical interviews and software development.",
      code: "CS201",
      facultyId: 1,
      thumbnail: "/images/course-data-structures.jpg",
      status: "published" as const,
    },
    {
      title: "Advanced Algorithms",
      description: "Deep dive into graph algorithms, dynamic programming, and complexity analysis.",
      code: "CS301",
      facultyId: 2,
      thumbnail: "/images/course-algorithms.jpg",
      status: "published" as const,
    },
    {
      title: "Full-Stack Web Development",
      description: "Build modern web applications with React, Node.js, and cloud technologies.",
      code: "CS350",
      facultyId: 1,
      thumbnail: "/images/course-web-dev.jpg",
      status: "published" as const,
    },
    {
      title: "Database Systems",
      description: "Learn relational database design, SQL, and NoSQL systems for enterprise applications.",
      code: "CS240",
      facultyId: 3,
      thumbnail: "/images/course-database.jpg",
      status: "published" as const,
    },
    {
      title: "AI & Machine Learning",
      description: "Introduction to artificial intelligence, neural networks, and machine learning algorithms.",
      code: "CS410",
      facultyId: 2,
      thumbnail: "/images/course-ai-ml.jpg",
      status: "published" as const,
    },
    {
      title: "Cybersecurity Fundamentals",
      description: "Understanding security principles, encryption, network security, and ethical hacking.",
      code: "CS380",
      facultyId: 3,
      thumbnail: "/images/course-cybersecurity.jpg",
      status: "published" as const,
    },
  ];

  await db.insert(courses).values(courseData);
  console.log(`Inserted ${courseData.length} courses`);

  const lectureData = [
    { courseId: 1, title: "Introduction to Arrays", description: "Learn about array data structure and basic operations", unit: "Unit 1: Arrays & Strings", videoUrl: "https://www.youtube.com/embed/67_aMPDk2wA", thumbnail: "/images/course-data-structures.jpg", duration: 1845, status: "published" as const, viewCount: 234 },
    { courseId: 1, title: "Linked Lists Deep Dive", description: "Singly and doubly linked lists with implementation", unit: "Unit 2: Linked Lists", videoUrl: "https://www.youtube.com/embed/njTh_OwMljA", thumbnail: "/images/course-data-structures.jpg", duration: 2240, status: "published" as const, viewCount: 189 },
    { courseId: 1, title: "Stack and Queue Implementation", description: "LIFO and FIFO data structures", unit: "Unit 3: Stacks & Queues", videoUrl: "https://www.youtube.com/embed/67_aMPDk2wA", thumbnail: "/images/course-data-structures.jpg", duration: 1960, status: "published" as const, viewCount: 156 },
    { courseId: 1, title: "Binary Search Tree", description: "BST operations, traversal, and balancing", unit: "Unit 4: Trees", videoUrl: "https://www.youtube.com/embed/njTh_OwMljA", thumbnail: "/images/course-data-structures.jpg", duration: 2450, status: "published" as const, viewCount: 142 },
    { courseId: 2, title: "Graph Representations", description: "Adjacency matrix and list representations", unit: "Unit 1: Graph Theory", videoUrl: "https://www.youtube.com/embed/67_aMPDk2wA", thumbnail: "/images/course-algorithms.jpg", duration: 2100, status: "published" as const, viewCount: 98 },
    { courseId: 2, title: "Dijkstra's Algorithm", description: "Shortest path algorithm with priority queues", unit: "Unit 2: Shortest Path", videoUrl: "https://www.youtube.com/embed/njTh_OwMljA", thumbnail: "/images/course-algorithms.jpg", duration: 1890, status: "published" as const, viewCount: 87 },
    { courseId: 3, title: "React Component Architecture", description: "Building scalable React applications", unit: "Unit 1: React Fundamentals", videoUrl: "https://www.youtube.com/embed/67_aMPDk2wA", thumbnail: "/images/course-web-dev.jpg", duration: 2340, status: "published" as const, viewCount: 312 },
    { courseId: 3, title: "Node.js Backend Development", description: "RESTful APIs with Express and middleware", unit: "Unit 2: Backend", videoUrl: "https://www.youtube.com/embed/njTh_OwMljA", thumbnail: "/images/course-web-dev.jpg", duration: 2560, status: "published" as const, viewCount: 267 },
    { courseId: 4, title: "SQL Fundamentals", description: "SELECT, JOIN, and aggregate queries", unit: "Unit 1: Relational Databases", videoUrl: "https://www.youtube.com/embed/67_aMPDk2wA", thumbnail: "/images/course-database.jpg", duration: 1980, status: "published" as const, viewCount: 178 },
    { courseId: 4, title: "NoSQL with MongoDB", description: "Document databases and schema design", unit: "Unit 2: NoSQL", videoUrl: "https://www.youtube.com/embed/njTh_OwMljA", thumbnail: "/images/course-database.jpg", duration: 2120, status: "published" as const, viewCount: 134 },
    { courseId: 5, title: "Neural Networks Basics", description: "Perceptrons, activation functions, and backpropagation", unit: "Unit 1: Neural Networks", videoUrl: "https://www.youtube.com/embed/67_aMPDk2wA", thumbnail: "/images/course-ai-ml.jpg", duration: 2670, status: "published" as const, viewCount: 245 },
    { courseId: 5, title: "Convolutional Networks", description: "CNN architecture for image recognition", unit: "Unit 2: Deep Learning", videoUrl: "https://www.youtube.com/embed/njTh_OwMljA", thumbnail: "/images/course-ai-ml.jpg", duration: 2890, status: "published" as const, viewCount: 198 },
    { courseId: 6, title: "Cryptography Principles", description: "Encryption, hashing, and digital signatures", unit: "Unit 1: Security Foundations", videoUrl: "https://www.youtube.com/embed/67_aMPDk2wA", thumbnail: "/images/course-cybersecurity.jpg", duration: 2340, status: "published" as const, viewCount: 156 },
    { courseId: 6, title: "Network Security", description: "Firewalls, VPNs, and intrusion detection", unit: "Unit 2: Network Defense", videoUrl: "https://www.youtube.com/embed/njTh_OwMljA", thumbnail: "/images/course-cybersecurity.jpg", duration: 2450, status: "published" as const, viewCount: 123 },
  ];

  await db.insert(lectures).values(lectureData);
  console.log(`Inserted ${lectureData.length} lectures`);

  const notesData = [
    { courseId: 1, lectureId: 1, title: "Array Operations Cheat Sheet", description: "Quick reference for array time complexities", pdfUrl: "/pdfs/array-cheatsheet.pdf", unit: "Unit 1: Arrays & Strings", tags: "arrays,complexity,reference" },
    { courseId: 1, lectureId: 2, title: "Linked List Implementation Guide", description: "Step-by-step linked list implementation in Python", pdfUrl: "/pdfs/linked-list-guide.pdf", unit: "Unit 2: Linked Lists", tags: "linked-list,python,implementation" },
    { courseId: 2, lectureId: 5, title: "Graph Algorithms Summary", description: "Summary of BFS, DFS, Dijkstra, and Bellman-Ford", pdfUrl: "/pdfs/graph-algorithms.pdf", unit: "Unit 1: Graph Theory", tags: "graphs,algorithms,summary" },
    { courseId: 3, lectureId: 7, title: "React Hooks Reference", description: "Complete guide to useState, useEffect, and custom hooks", pdfUrl: "/pdfs/react-hooks.pdf", unit: "Unit 1: React Fundamentals", tags: "react,hooks,frontend" },
    { courseId: 4, lectureId: 9, title: "SQL Query Patterns", description: "Common SQL patterns and optimization techniques", pdfUrl: "/pdfs/sql-patterns.pdf", unit: "Unit 1: Relational Databases", tags: "sql,database,queries" },
    { courseId: 5, lectureId: 11, title: "Backpropagation Math", description: "Mathematical foundations of neural network training", pdfUrl: "/pdfs/backprop-math.pdf", unit: "Unit 1: Neural Networks", tags: "neural-networks,math,deep-learning" },
  ];

  await db.insert(notes).values(notesData);
  console.log(`Inserted ${notesData.length} notes`);

  const announcementData = [
    { facultyId: 1, courseId: 1, title: "New Lecture: Binary Search Tree", content: "A new lecture on Binary Search Trees has been uploaded. Please complete the previous lectures before starting this one.", type: "lecture" as const },
    { facultyId: 2, courseId: 5, title: "Assignment 1 Due Date Extended", content: "The deadline for Assignment 1 has been extended to next Friday. Please use this extra time to refine your models.", type: "assignment" as const },
    { facultyId: 3, courseId: 6, title: "Midterm Exam Schedule", content: "The midterm exam will be held on March 15th. Topics covered: Units 1-3.", type: "general" as const },
    { facultyId: 1, courseId: 3, title: "Project Guidelines Updated", content: "Updated project guidelines are now available. Please check the notes section for the latest version.", type: "assignment" as const },
    { facultyId: 2, title: "Campus WiFi Maintenance", content: "Campus WiFi will be under maintenance this Saturday from 2-4 AM. All online services will be temporarily unavailable.", type: "urgent" as const },
  ];

  await db.insert(announcements).values(announcementData);
  console.log(`Inserted ${announcementData.length} announcements`);

  const messageData = [
    { name: "Sarah Chen", email: "sarah.chen@student.edu", content: "EduPortal has completely transformed how I study. The video lectures are incredibly well-organized and the progress tracking keeps me motivated!" },
    { name: "Marcus Johnson", email: "marcus.j@student.edu", content: "The faculty dashboard makes it so easy to track student engagement. I can see exactly which topics need more explanation." },
    { name: "Priya Sharma", email: "priya.s@student.edu", content: "Being able to bookmark specific timestamps in lectures is a game-changer. I can easily revisit key concepts during exam prep." },
    { name: "David Kim", email: "david.k@student.edu", content: "The AI study assistant helped me understand dynamic programming when I was stuck. Highly recommend this platform!" },
    { name: "Emma Wilson", email: "emma.w@student.edu", content: "Love the clean interface and dark mode. Studying late at night is much easier on the eyes now." },
  ];

  await db.insert(messages).values(messageData);
  console.log(`Inserted ${messageData.length} guestbook messages`);

  console.log("Seeding complete!");
}

seed().catch(console.error);
