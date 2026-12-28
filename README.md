# Alumni Connect Hub

Create a highly professional web/mobile application called "Alumni".

Purpose:

Alumni is a smart networking and mentorship platform that connects alumni with current students to provide mentorship, career guidance, industry insights, and professional networking opportunities.

Design Philosophy:

The application must feel modern, premium, and highly intuitive. Use psychologically attractive UI principles that keep users engaged and make navigation effortless.

Psychology-Based UX Requirements:

- Use a clean minimal interface with strong visual hierarchy

- Use colors that build trust and professionalism (deep blue, white, soft gradients)

- Apply attention-driven design (contrast, spacing, card layouts)

- Include subtle animations and smooth transitions

- Ensure users can complete actions within 2–3 clicks

- Make the interface extremely user friendly and intuitive

- Use modern UI components such as cards, profile panels, and dashboards

- Include engaging micro-interactions

User Roles:

1. Alumni

2. Students

Authentication:

- Secure signup and login

- Role-based access (Alumni or Student)

Alumni Features:

Alumni can create professional profiles including:

- Full Name

- Education

- Current Job Title

- Company

- Years of Experience

- Skills / Expertise

- Industry Domain

- Professional Bio

- Profile Picture

- Mentorship availability

Student Features:

Students should be able to:

- Search alumni by skills, industry, or company

- Browse alumni directory

- View alumni profiles

- Send mentorship requests with a message

Mentorship Request System:

Students can send requests to alumni.

Each request contains:

- Student Name

- Message

- Request Status (Pending / Accepted / Rejected)

- Timestamp

Alumni Dashboard:

Alumni can:

- View mentorship requests

- Accept or reject requests

- See student profiles

Student Dashboard:

Students can:

- Track sent mentorship requests

- See request status

- Manage mentorship connections

Database Models:

Users

- id

- name

- email

- password

- role

AlumniProfile

- id

- user_id

- education

- company

- experience

- skills

- industry

- bio

- profile_photo

MentorshipRequests

- id

- student_id

- alumni_id

- message

- status

- created_at

Pages Required:

1. Landing Page (modern and visually attractive)

2. Login / Signup

3. Alumni Directory

4. Alumni Profile Page

5. Search and Filter Page

6. Student Dashboard

7. Alumni Dashboard

8. Mentorship Request Management Page

Non-Functional Requirements:

- Mobile responsive design

- Fast loading

- Secure authentication

- Professional UI

- Role-based access

- Clean database structure

Goal:

Build a clean, professional MVP version of the "Alumni" platform that demonstrates profile creation, alumni discovery, mentorship requests, and a smooth, engaging user experience.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://mentorly-link-hub.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/039b7412-7021-44cb-b659-557950bdcf13).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
