# Benifit Platform Architecture

## Project Concept
**Benifit** is a freelancing marketplace platform that connects clients and freelancers. It has a unique onboarding flow where only clients can register directly. Freelancers must apply through an application form and must be approved by an admin before they can access freelancer-specific features.

---

## 👥 System Roles and User Flow

### 1. Client Flow
- **Registration**: Clients can sign up directly.
- **Project Posting**: Clients can post new projects specifying requirements, budget, etc.
- **Hiring**: Clients review proposals received from freelancers, accept a proposal, and hire the freelancer.
- **Flow**: Register → Login → Post Project → Receive Freelancer Proposals → Hire Freelancer

### 2. Freelancer Flow
- **Application**: Developers/Designers submit an application form showcasing their skills and portfolio.
- **Approval**: Waiting for admin approval.
- **Proposal Submission**: Once approved and converted to a `freelancer` user account, they can browse available projects and submit proposals.
- **Flow**: Apply as Freelancer → Admin Approval → Access Freelancer Dashboard → Apply to Projects

### 3. Admin Flow
- **Review System**: Admins have a dashboard to view all pending freelancer applications.
- **Moderation**: They can approve or reject applications, which automatically governs freelancer creation.
- **Platform Monitoring**: Admins monitor existing users, projects, and disputes.
- **Flow**: Login → Review Freelancer Applications → Approve or Reject → Monitor Users and Projects

---

## 🏗️ Architecture

### Frontend
- **Framework**: React.js (Vite)
- **Role**: Serves the user interfaces for clients, freelancers, and admins. Handles state management, routing, and UI rendering.

### Backend
- **Framework**: Node.js with Express.js
- **Role**: Provides the REST API for the frontend, handles business logic, validation, authentication, and talks to the database.

### Database
- **Type**: MongoDB
- **ORM**: Mongoose
- **Role**: Stores all persistent data including users, projects, proposals, applications, messages, and reviews.

### External Services
- **File Uploads**: Cloudinary (used for storing freelancer portfolios, profile pictures, or project attachments).
- **Authentication**: JWT (JSON Web Tokens) for stateless, secure user sessions.

---

## 🗄️ Database Schema Design (Mongoose)

### 1. User Collection
Stores all approved system users (Clients, Admin, and Approved Freelancers).
```javascript
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Hashed using bcrypt
  role: { type: String, enum: ['client', 'freelancer', 'admin'], default: 'client' },
  createdAt: { type: Date, default: Date.now }
});
```

### 2. FreelancerApplication Collection
Stores pending and processed freelancer applications before they are given actual user accounts.
```javascript
const applicationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true }, // Should be unique constraint for pending apps
  skill: [{ type: String, required: true }],
  experience: { type: String, required: true },
  portfolio: { type: String }, // Cloudinary URL
  bio: { type: String, required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});
```

### 3. Project Collection
Stores the projects posted by clients.
```javascript
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  budget: { type: Number, required: true },
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  requiredSkills: [{ type: String }],
  status: { type: String, enum: ['open', 'in_progress', 'completed', 'cancelled'], default: 'open' },
  createdAt: { type: Date, default: Date.now }
});
```

### 4. Proposal Collection
Stores the bids/proposals submitted by freelancers for specific projects.
```javascript
const proposalSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  freelancerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bidAmount: { type: Number, required: true },
  proposalText: { type: String, required: true },
  status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});
```

### 5. Message Collection
Stores direct messages between users (e.g., Client and Freelancer discussing a project).
```javascript
const messageSchema = new mongoose.Schema({
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  receiverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});
```

### 6. Review Collection
Stores feedback left by clients for freelancers upon project completion.
```javascript
const reviewSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  freelancerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  review: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
```

---

## 🔄 Relationships and Data Flow

### Entity Relationships
- **User to Project (One-to-Many)**: A Client (`User`) can have multiple `Projects`. The `clientId` in `Project` references the `User` collection.
- **Project to Proposal (One-to-Many)**: A `Project` can receive multiple `Proposals`. The `projectId` inside `Proposal` connects back.
- **User to Proposal (One-to-Many)**: A Freelancer (`User`) can submit multiple `Proposals`. The `freelancerId` references the `User`.
- **User to Message (One-to-Many)**: A `User` can send or receive multiple `Messages`.
- **Project to Review (One-to-One)**: Once a `Project` is completed, a `Review` is tied to it (linking `projectId`, `clientId`, and `freelancerId`).

### Typical System Data Flow
1. **Unregistered Freelancer Route**: A guest user fills out the Freelancer Form. The backend creates a `FreelancerApplication` document. This document sits waiting for an Admin.
2. **Approval Action**: An admin logs in and fetches `FreelancerApplication` where `status: 'pending'`. Upon clicking "Approve", the backend takes the data from the application, generates a temporary password (or sends an email for password setup), creates a new `User` document with `role: 'freelancer'`, and updates the application status to `approved`.
3. **Project Posting**: A Client logs in (receives a JWT token). They send a POST request with the project details. The backend attaches their `User._id` to the new `Project.clientId`.
4. **Bidding**: The Freelancer queries `Projects` where `status: 'open'`. They submit a proposal, which creates a `Proposal` document linking their `freelancerId` and the `projectId`.
5. **Contracting & Comms**: The Client accepts the proposal (updating `Proposal.status` to `accepted` and `Project.status` to `in_progress`). Users can now start creating `Message` documents referencing each other. 
6. **Completion**: The Client closes the project, updating `Project.status` to `completed`, and submits a `Review` which references both the project, the client, and the freelancer.
