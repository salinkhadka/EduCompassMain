import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const API_URL = "http://localhost:3000/api/recommendations";

// Setup axios interceptor for token
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// =====================
// GET ALL RECOMMENDATIONS (Dashboard)
// =====================
export const useAllRecommendations = () =>
  useQuery({
    queryKey: ["all-recommendations"],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/all`);
      return data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });

// =====================
// GET UNIVERSITY RECOMMENDATIONS
// =====================
export const useUniversityRecommendations = (options = {}) => {
  const { limit = 12, diverse = true, enabled = true } = options;

  return useQuery({
    queryKey: ["university-recommendations", { limit, diverse }],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/universities`, {
        params: { limit, diverse },
      });
      return data;
    },
    enabled,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};

// =====================
// GET COURSE RECOMMENDATIONS
// =====================
export const useCourseRecommendations = (options = {}) => {
  const { limit = 12, diverse = true, enabled = true } = options;

  return useQuery({
    queryKey: ["course-recommendations", { limit, diverse }],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/courses`, {
        params: { limit, diverse },
      });
      return data;
    },
    enabled,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};

// =====================
// GET SCHOLARSHIP RECOMMENDATIONS
// =====================
export const useScholarshipRecommendations = (options = {}) => {
  const { limit = 12, enabled = true } = options;

  return useQuery({
    queryKey: ["scholarship-recommendations", { limit }],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/scholarships`, {
        params: { limit },
      });
      return data;
    },
    enabled,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};

// =====================
// GET SIMILAR UNIVERSITIES
// =====================
export const useSimilarUniversities = (universityId, options = {}) => {
  const { limit = 8, enabled = true } = options;

  return useQuery({
    queryKey: ["similar-universities", universityId, { limit }],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/similar/${universityId}`, {
        params: { limit },
      });
      return data;
    },
    enabled: enabled && !!universityId,
    staleTime: 10 * 60 * 1000, // 10 minutes
    cacheTime: 15 * 60 * 1000, // 15 minutes
  });
};

// =====================
// HELPER: Format Recommendation Reasons
// =====================
export const formatRecommendationReasons = (reasons) => {
  if (!reasons || reasons.length === 0) return "Recommended for you";
  
  // Take top 3 reasons
  return reasons.slice(0, 3).join(" • ");
};

// =====================
// HELPER: Get Recommendation Badge Color
// =====================
export const getRecommendationBadgeColor = (score) => {
  if (score >= 80) return "bg-green-500";
  if (score >= 60) return "bg-blue-500";
  if (score >= 40) return "bg-yellow-500";
  return "bg-gray-500";
};

// =====================
// HELPER: Get Recommendation Label
// =====================
export const getRecommendationLabel = (score) => {
  if (score >= 80) return "Highly Recommended";
  if (score >= 60) return "Good Match";
  if (score >= 40) return "Worth Exploring";
  return "Recommended";
};

// =====================
// EXAMPLE USAGE COMPONENTS
// =====================

/*
// Example 1: Dashboard with All Recommendations
function DashboardRecommendations() {
  const { data, isLoading, error } = useAllRecommendations();

  if (isLoading) return <div>Loading recommendations...</div>;
  if (error) return <div>Error loading recommendations</div>;

  return (
    <div>
      <h2>Your Personalized Recommendations</h2>
      
      <section>
        <h3>Recommended Universities</h3>
        {data.data.universities.map(uni => (
          <UniversityCard 
            key={uni._id}
            university={uni}
            score={uni.recommendationScore}
            reasons={uni.recommendationReasons}
          />
        ))}
      </section>

      <section>
        <h3>Recommended Courses</h3>
        {data.data.courses.map(course => (
          <CourseCard 
            key={course._id}
            course={course}
            score={course.recommendationScore}
            reasons={course.recommendationReasons}
          />
        ))}
      </section>

      <section>
        <h3>Recommended Scholarships</h3>
        {data.data.scholarships.map(scholarship => (
          <ScholarshipCard 
            key={scholarship._id}
            scholarship={scholarship}
            score={scholarship.recommendationScore}
            reasons={scholarship.recommendationReasons}
          />
        ))}
      </section>

      <div className="mt-4 p-4 bg-blue-50 rounded">
        <h4>Based on your profile:</h4>
        <ul>
          <li>Country: {data.meta.userProfile.preferredCountry}</li>
          <li>Degree: {data.meta.userProfile.degreeLevel}</li>
          <li>Field: {data.meta.userProfile.fieldOfStudy}</li>
        </ul>
      </div>
    </div>
  );
}

// Example 2: Dedicated Universities Page
function UniversitiesPage() {
  const { data, isLoading } = useUniversityRecommendations({ 
    limit: 20, 
    diverse: true 
  });

  if (isLoading) return <LoadingSkeleton />;

  return (
    <div>
      <h1>Recommended Universities for You</h1>
      <p>Based on: {data.meta.basedOn.preferredCountry}, {data.meta.basedOn.fieldOfStudy}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.data.map(university => (
          <div key={university._id} className="border rounded-lg p-4">
            <img src={university.logo} alt={university.name} />
            <h3>{university.name}</h3>
            <p>{university.city}, {university.country}</p>
            
            <div className="mt-2">
              <span className={`badge ${getRecommendationBadgeColor(university.recommendationScore)}`}>
                {getRecommendationLabel(university.recommendationScore)}
              </span>
            </div>
            
            <div className="mt-2 text-sm text-gray-600">
              <p>{formatRecommendationReasons(university.recommendationReasons)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Example 3: Similar Universities Widget
function SimilarUniversitiesWidget({ universityId }) {
  const { data, isLoading } = useSimilarUniversities(universityId, { limit: 6 });

  if (isLoading) return <div>Loading similar universities...</div>;
  if (!data || data.data.length === 0) return null;

  return (
    <div className="mt-8">
      <h3>Similar Universities</h3>
      <p className="text-sm text-gray-600">
        Based on: {data.basedOn.university} in {data.basedOn.country}
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {data.data.map(uni => (
          <div key={uni._id} className="border rounded p-3">
            <h4>{uni.name}</h4>
            <p className="text-sm">{uni.country}</p>
            <div className="mt-2 text-xs text-gray-500">
              Similarity: {uni.similarityScore}%
            </div>
            <ul className="text-xs mt-1">
              {uni.similarityReasons.map((reason, idx) => (
                <li key={idx}>• {reason}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// Example 4: Course Recommendations with Filters
function CourseRecommendationsPage() {
  const [limit, setLimit] = useState(12);
  const [diverse, setDiverse] = useState(true);

  const { data, isLoading, refetch } = useCourseRecommendations({ 
    limit, 
    diverse 
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1>Recommended Courses</h1>
        
        <div className="flex gap-4">
          <label>
            <input
              type="checkbox"
              checked={diverse}
              onChange={(e) => setDiverse(e.target.checked)}
            />
            Diverse Results
          </label>
          
          <select value={limit} onChange={(e) => setLimit(Number(e.target.value))}>
            <option value={12}>12 Results</option>
            <option value={24}>24 Results</option>
            <option value={36}>36 Results</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <LoadingSkeleton />
      ) : (
        <div className="grid gap-4">
          {data.data.map(course => (
            <CourseCard
              key={course._id}
              course={course}
              score={course.recommendationScore}
              reasons={course.recommendationReasons}
            />
          ))}
        </div>
      )}

      <div className="mt-4 p-4 bg-gray-50 rounded">
        <p className="text-sm">
          Showing {data.data.length} courses based on your {data.meta.basedOn.degreeLevel} 
          {data.meta.basedOn.fieldOfStudy && ` in ${data.meta.basedOn.fieldOfStudy}`}
        </p>
      </div>
    </div>
  );
}

// Example 5: Scholarship Recommendations
function ScholarshipRecommendations() {
  const { data, isLoading } = useScholarshipRecommendations({ limit: 15 });

  if (isLoading) return <LoadingSkeleton />;

  return (
    <div>
      <h2>Scholarships You Might Qualify For</h2>
      
      <div className="space-y-4">
        {data.data.map(scholarship => (
          <div key={scholarship._id} className="border rounded-lg p-4">
            <div className="flex justify-between">
              <div>
                <h3>{scholarship.name}</h3>
                <p className="text-sm text-gray-600">{scholarship.provider}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">{scholarship.amount}</p>
                {scholarship.deadline && (
                  <p className="text-sm text-gray-500">Due: {scholarship.deadline}</p>
                )}
              </div>
            </div>

            <div className="mt-3">
              <span className={`badge ${getRecommendationBadgeColor(scholarship.recommendationScore)}`}>
                Match: {Math.round(scholarship.recommendationScore)}%
              </span>
            </div>

            <div className="mt-2 text-sm">
              <p className="font-semibold">Why recommended:</p>
              <ul className="list-disc list-inside text-gray-600">
                {scholarship.recommendationReasons.map((reason, idx) => (
                  <li key={idx}>{reason}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
*/