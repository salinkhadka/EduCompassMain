import ScholarshipCard from "./ScholarshipCard";

export default function ScholarshipsList({
  scholarships,
  savedIds,
  onSave,
  onView,
}) {
  return (
    <div className="space-y-4">
      {scholarships.map((s) => (
        <ScholarshipCard
          key={s._id}
          scholarship={s}
          isSaved={savedIds.has(s._id)}
          onSave={() => onSave(s._id)}
          onView={() => onView(s._id)}
        />
      ))}
    </div>
  );
}
