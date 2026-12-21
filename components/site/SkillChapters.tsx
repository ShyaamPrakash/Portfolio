const chapters = [
  { title: 'The beginning.', description: 'My journey starts at PSG College of Technology, where I’m pursuing an Integrated M.Sc. in Software Systems. It’s a chance to connect mathematical ideas with the software we use every day.', details: 'Software Systems · 2025–2030' },
  { title: 'Learning the fundamentals.', description: 'Completing CS50x and solving 300 problems on LeetCode have shaped how I approach programming. I enjoy breaking problems down into algorithms, data structures and smaller pieces of logic.', details: '300 LeetCode problems solved · CS50x · C · C++' },
  { title: 'Building things.', description: 'I learn by turning ideas into working projects. From a campus marketplace to canteen operations and house price prediction, each project gives me a different problem to understand.', details: 'Python · Web development · SQL · Machine learning' },
  { title: 'Beyond the code.', description: 'I serve as a class representative and an executive member of the Student Research Council at PSG College of Technology. I value listening to others, sharing what I learn and working together to solve problems.', details: 'Student Research Council · Student leadership · Collaboration' },
];

export function SkillChapters() {
  return <>{chapters.map((chapter, index) =>
    <section key={chapter.title} data-system-part={index} className={`processor-chapter ${index % 2 ? 'chapter-right' : ''}`}>
      <div className="chapter-copy">
        <h2>{chapter.title}</h2>
        <p>{chapter.description}</p>
        <span>{chapter.details}</span>
      </div>
    </section>
  )}</>;
}
