export const samplePosts = Array.from({length: 36}).map((_, i) => {
  const id = `post_${1000+i}`;
  const status = "pending";
  return {
    id,
    title: `Sample Post Title ${i+1}`,
    content: `Full post content of ${id}. This can include multiple paragraphs and images (mock).`,
    author: { username: `user${i+1}`, id: `user_${i+1}` },
    reportedReason: ["Spam","Harassment","Misinformation","Other"][i%4],
    reportedAt: new Date(Date.now() - i*1000*60*60).toISOString(),
    status,
    reportCount: Math.floor(Math.random()*10)+1
  };
});