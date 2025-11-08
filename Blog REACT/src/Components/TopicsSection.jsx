import React from "react";
import "../Topics.css";
import { ArrowUpRight, Flower, Heart, Handshake, Bot, Sparkles, Brain, User } from "lucide-react";

function TopicsSection() {
  const topics = [
    {
      icon: <ArrowUpRight color="#9b5de5" size={28} />,
      title: "Professional growth",
      text: "Gain practical insights and strategies to develop your skills, navigate challenges, and take meaningful steps toward achieving your career goals.",
      posts: 27,
      color: "#f3e8ff",
    },
    {
      icon: <Flower color="#00b894" size={28} />,
      title: "Design process",
      text: "Uncover actionable strategies and flexible approaches to improve collaboration, manage complexity, and streamline workflows across all stages of the design process.",
      posts: 26,
      color: "#e6faf2",
    },
    {
      icon: <Heart color="#ff6b81" size={28} />,
      title: "Career development",
      text: "Discover actionable ways to grow your career, navigate workplace dynamics, and build the skills you need to achieve your professional goals.",
      posts: 19,
      color: "#ffe6ee",
    },
    {
      icon: <Handshake color="#ffa94d" size={28} />,
      title: "Collaboration",
      text: "Learn how to foster stronger teamwork, bridge communication gaps, and align design and development efforts to create impactful solutions together.",
      posts: 13,
      color: "#fff3e0",
    },
    {
      icon: <User color="#6c63ff" size={28} />,
      title: "Mindset",
      text: "Dive into strategies that help you stay curious, learn more about yourself and others, tackle challenges, and approach your UX work with clarity and confidence.",
      posts: 15,
      color: "#eceaff",
    },
    {
      icon: <Sparkles color="#f9c74f" size={28} />,
      title: "Popular",
      text: "Explore articles that have sparked the most interest, offering practical tips, insightful strategies, and relatable stories for everyday UX challenges.",
      posts: 21,
      color: "#fff9e6",
    },
    {
      icon: <Bot color="#ff4d6d" size={28} />,
      title: "AI",
      text: "Explore how AI is transforming design and content creation, opening doors to new roles, smarter workflows, and innovative ways to tackle challenges.",
      posts: 17,
      color: "#ffe9ec",
    },
    {
      icon: <Brain color="#00b4d8" size={28} />,
      title: "Emotional intelligence",
      text: "Learn how understanding emotions can strengthen work relationships, improve communication, and support meaningful collaboration and interactions.",
      posts: 14,
      color: "#e0f7fa",
    },
  ];

  return (
    <section className="topics-section">
      <h3 className="topics-title">
        <span className="span">⭘</span> EXPLORE TOPICS
      </h3>

      <div className="topics-grid">
        {topics.map((topic, index) => (
          <div
            className="topic-card"
            key={index}
            style={{ backgroundColor: topic.color }}
          >
            <div className="topic-icon">{topic.icon}</div>
            <h4>{topic.title}</h4>
            <p>{topic.text}</p>
            <span className="topic-posts">{topic.posts} posts</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TopicsSection;