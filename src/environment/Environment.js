import dev from '../../env.dev.json';
import uat from '../../env.uat.json';
import prod from '../../env.prod.json';
import { current } from '../../env.current.json';
const env = current === 'dev' ? dev : current === 'uat' ? uat : prod;

// export const host = env.HOST;
// export const rootApiUrl = env.ROOT_API_URL;
// export const issuer = env.ISSUER;

// export const storyService = `${rootApiUrl}/story-service`;
// export const carouselService = `${rootApiUrl}/carousel-service`;
// export const assessmentService = `${rootApiUrl}/assessment-service`;
// export const productService = `${rootApiUrl}/product-service`;
// export const chooseYourGoalServive = `${rootApiUrl}/master-data-service`;
// export const couponService = `${rootApiUrl}/coupon-service`;
// export const testimonialService = `${rootApiUrl}/testimonial-service`;
// export const orderService = `${rootApiUrl}/order-service`;
// export const studentService = `${rootApiUrl}/student-service`;

// export const rootApiUrl = "http://ac875750291f44ed08afbbace93f5a7d-36990a83063b1bb4.elb.ap-south-1.amazonaws.com";

//Dev Variables
// export const host = 'api.dev.examfactor.co';
// export const rootApiUrl = 'https://api.dev.examfactor.co';
// export const issuer = 'https://identity.dev.examfactor.co/realms/exam-factor';

//Prod Variables
// export const rootApiUrl = 'https://api.examfactor.com/';
// export const host = 'api.examfactor.co';
// export const issuer = 'https://identity.examfactor.com/realms/exam-factor';

// UAT Variables
// export const rootApiUrl = "https://api.uat.theexamfactor.com/";
// export const host = "api.uat.theexamfactor.co";
// export const issuer = "https://identity.uat.theexamfactor.com/realms/exam-factor";

// export const storyService = `${rootApiUrl}/story-service`;
// export const carouselService = `${rootApiUrl}/carousel-service`;
// export const assessmentService = `${rootApiUrl}/assessment-service`;
// export const productService = `${rootApiUrl}/product-service`;
// export const chooseYourGoalServive = `${rootApiUrl}/master-data-service`;
// export const couponService = `${rootApiUrl}/coupon-service`;
// export const testimonialService = `${rootApiUrl}/testimonial-service`;
// export const orderService = `${rootApiUrl}/order-service`;
// export const studentService = `${rootApiUrl}/student-service`;

// import dev from '../../env.dev.json';
// import current from '../../env.current.json';
// const env = current.current === 'dev' ? dev : null;
export const host = env.HOST;
export const rootApiUrl = env.ROOT_API_URL;
export const loginService = `${rootApiUrl}/auth-service`;
export const assessmentService = `${rootApiUrl}/assessment-service`;
export const studentService = `${rootApiUrl}/b2b-student-service`;
export const masterDataService = `${rootApiUrl}/master-data-service`;
export const faqService = `${rootApiUrl}/faq-service`;
export const orderService = `${rootApiUrl}/order-service`;
