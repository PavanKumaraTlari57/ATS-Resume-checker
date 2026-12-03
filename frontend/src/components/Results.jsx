function SkillList({ title, skills, badgeClass, emptyText }) {
  return (
    <div className="mb-6">
      <h3 className="mb-2 font-semibold">{title}</h3>
      {skills.length === 0 ? (
        <p className="text-sm text-slate-500">{emptyText}</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className={`rounded-full px-3 py-1 text-sm ${badgeClass}`}
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

function InsightList({ title, items }) {
  if (!items || items.length === 0) return null

  return (
    <div className="mb-5">
      <h3 className="mb-2 font-semibold">{title}</h3>
      <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default function Results({ analysis }) {
  const score = analysis.match_score
  const insights = analysis.insights

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg">
      <h2 className="mb-2 text-lg font-semibold">Your match score</h2>
      <p className="mb-3 text-5xl font-bold text-blue-600">{score}%</p>

      <div className="mb-8 h-3 w-full rounded-full bg-slate-200">
        <div
          className="h-3 rounded-full bg-blue-600"
          style={{ width: `${score}%` }}
        />
      </div>

      <SkillList
        title="Matched skills"
        skills={analysis.matched_skills}
        badgeClass="bg-green-100 text-green-800"
        emptyText="No matching skills were found."
      />

      <SkillList
        title="Missing skills"
        skills={analysis.missing_skills}
        badgeClass="bg-red-100 text-red-800"
        emptyText="Great! No required skills are missing."
      />

      <hr className="my-6" />

      <h2 className="mb-3 text-lg font-semibold">AI insights</h2>

      {insights ? (
        <>
          <p className="mb-5 rounded bg-slate-100 p-3 text-sm text-slate-700">
            {insights.summary}
          </p>
          <InsightList title="Strengths" items={insights.strengths} />
          <InsightList title="Weaknesses" items={insights.weaknesses} />
          <InsightList title="Achievements" items={insights.achievements} />
          <InsightList
            title="Recommendations"
            items={insights.recommendations}
          />
        </>
      ) : (
        <p className="rounded bg-yellow-100 p-3 text-sm text-yellow-800">
          The AI insights are not available right now. Your score and skills
          above are still correct. Please try analyzing again in a moment.
        </p>
      )}
    </div>
  )
}