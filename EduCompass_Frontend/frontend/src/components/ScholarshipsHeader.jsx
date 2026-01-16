export default function ScholarshipsHeader({ sort, setSort }) {
  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <h1 className="text-2xl font-bold">
          Scholarships Available for International Students
        </h1>
        <p className="text-gray-500 text-sm">
          Browse curated funding opportunities
        </p>
      </div>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border rounded-lg px-4 py-2 text-sm"
      >
        <option value="deadline">Deadline · Soonest first</option>
        <option value="amount_desc">Amount · High to Low</option>
      </select>
    </div>
  );
}
