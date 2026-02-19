
export interface VisaType {
  title: string;
  duration: string;
}

export interface Country {
  id: string;
  name: string;
  image: string;
  description: string;
  visaTypes: VisaType[];
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  country: string;
  text: string;
  rating: number;
}
