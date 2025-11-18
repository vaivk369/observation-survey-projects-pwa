interface Environment {
  baseURL: string;
  production: boolean;
  surveyBaseURL?: string; 
  projectsBaseURL?:string;
  capabilities:'all' | 'project' | 'survey';
}

//projects and survey for non-docker
// export const environment:Environment = {
//   production: true,
//   baseURL: '<base-url>',
//   projectsBaseURL: '<project-base-url>',
//   surveyBaseURL: '<survey-base-url>'
// }s

//projects and survey for docker
export const environment:Environment = {
  production: false,
  baseURL: 'http://localhost:5006',
  projectsBaseURL: 'http://localhost:5003',
  surveyBaseURL: 'http://localhost:5002',
  capabilities:'all'
}


//survey-only

// export const environment = {
//   production: true,
//   baseURL: "<survey-base-url>"
// };

//projects-only

// export const environment = {
//   production: true,
//   baseURL: "<projects-base-url>"
// };