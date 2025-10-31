# HealthOrbit UAE - Healthcare Management Platform

![HealthOrbit Version](https://img.shields.io/badge/version-1.3.0-blue.svg)
![Angular](https://img.shields.io/badge/Angular-19.2.6-red.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.4-blue.svg)
![License](https://img.shields.io/badge/license-Private-green.svg)

## 🏥 Overview

HealthOrbit UAE is a comprehensive healthcare management platform designed to streamline medical consultations, patient management, and healthcare workflows. The application serves multiple stakeholders including doctors, patients, healthcare organizations, and administrators.

### 🚀 Key Features

- **Multi-Role Support**: Supports Super Admin, Admin, Doctor, Organization, Sales, and Consultant Nurse roles
- **Doctor-Patient Conversations**: Real-time consultation management with live transcription
- **Electronic Health Records (EHR)**: Complete EHR system clone with patient data management
- **AI-Powered Features**: Ask AI functionality for medical assistance and insights
- **Audit Tracking**: Comprehensive logging and tracking of all system activities
- **Template Management**: Customizable templates for medical documentation
- **Form Builder**: Dynamic form creation for medical assessments
- **Real-time Communication**: WebSocket integration for live updates
- **Multi-language Support**: Internationalization with Google Translate API integration
- **Security**: JWT authentication, role-based access control, and data encryption

## 🏗️ Architecture

### Frontend Technologies
- **Framework**: Angular 19.2.6
- **UI Components**: Angular Material 18.2.3, Bootstrap 5.3.3
- **State Management**: RxJS 7.8.0 with Signals
- **Real-time**: Socket.IO Client 4.8.1
- **Charts**: Chart.js 4.4.4
- **Security**: JSEncrypt 3.3.2, Crypto-JS 4.2.0
- **Monitoring**: Sentry Angular 9.0.1

### Core Modules

#### 🔐 Authentication & Authorization
- Multi-role login system (Doctor/Organization registration)
- JWT token-based authentication
- Role-based route guards
- Session management with idle timeout

#### 👨‍⚕️ Doctor Module
- **Live Transcription**: Real-time conversation recording and transcription
- **Patient Sessions**: Manage patient consultations and sessions
- **Medical Coding**: ICD/CPT code management
- **Summary Generation**: AI-powered consultation summaries
- **Patient Profiles**: Comprehensive patient information management

#### 🏥 Organization Module
- **Dashboard**: Organizational overview and analytics
- **Doctor Management**: Create and manage doctor profiles
- **Patient Management**: Centralized patient data handling

#### 🔧 Administrative Features
- **Audit Tracking**: Complete system activity logging
- **Template Management**: Medical template creation and management
- **Form Builder**: Dynamic medical form creation
- **Feedback System**: User feedback and rating management

#### 📊 EHR Integration
- **Medical Records**: Complete electronic health record system
- **Data Import/Export**: CSV export functionality
- **Patient History**: Comprehensive medical history tracking

## 🛠️ Installation

### Prerequisites
- Node.js (version 18.x or higher)
- npm or yarn package manager
- Angular CLI 19.2.7

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://gitlab.anviam.com/angular/healthorbituae_angular.git
   cd healthorbit_frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Configure the environment files:
   - `src/environments/environment.ts` (Production)
   - `src/environments/environment.development.ts` (Development)
   - `src/environments/environment.staging.ts` (Staging)

4. **Start the development server**
   ```bash
   npm start
   # or
   ng serve --configuration development
   ```

5. **Build for production**
   ```bash
   npm run build
   # or
   ng build --configuration production
   ```

## 🌐 Environment Configuration

### Required Environment Variables
- `url`: Backend API endpoint
- `socket`: WebSocket server URL
- `GOOGLE_TRANSLATE_API_KEY`: Google Translate API key
- `CRYPTO_SECRET_KEY`: Encryption secret key
- `PUBLICKEY`: Public key for encryption
- `reCaptcha.siteKey`: reCAPTCHA site key

## 📱 Application Structure

```
src/
├── app/
│   ├── auth/                    # Authentication modules
│   ├── doctor-conversation/     # Doctor consultation features
│   ├── ehr-clone/              # Electronic Health Records
│   ├── audit-tracking/         # Activity logging
│   ├── form-builder/           # Dynamic form creation
│   ├── template-management/    # Medical templates
│   ├── home/                   # Dashboard modules
│   │   ├── admin/              # Admin features
│   │   ├── doctor/             # Doctor management
│   │   └── organisation/       # Organization management
│   └── shared/                 # Shared components & services
├── assets/                     # Static assets
├── environments/               # Environment configurations
└── theme/                     # SCSS theme files
```

## 👥 User Roles & Permissions

| Role | Code | Permissions |
|------|------|-------------|
| Super Admin | ROLE_S_A | Full system access |
| Admin | ROLE_A | Administrative functions |
| Organization | ROLE_O | Organization management |
| Doctor | ROLE_D | Patient consultations |
| Sales | ROLE_S | Sales activities |
| Consultant Nurse | ROLE_N | Consultation support |

## 🔧 Development

### Available Scripts
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run unit tests
- `npm run watch` - Build in watch mode

### Code Standards
- TypeScript strict mode enabled
- SCSS for styling with Angular Material theme
- Component-based architecture
- Reactive forms and RxJS patterns
- Angular best practices and style guide compliance

## 🚀 Deployment

The application supports multiple deployment environments:
- **Development**: Local development with hot reload
- **Staging**: Pre-production testing environment
- **Production**: Live production environment
- **Pre-prod**: UAT environment

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-based Access Control**: Granular permissions system
- **Data Encryption**: Client-side encryption for sensitive data
- **reCAPTCHA**: Bot protection
- **CSP Policy**: Content Security Policy implementation
- **Session Management**: Automatic logout on inactivity
- **Audit Logging**: Complete activity tracking

## 📞 Support

For technical support and inquiries, please contact the development team through the appropriate channels.

## 🔄 Version History

Current version: **1.3.0**

See [CHANGELOG.md](CHANGELOG.md) for detailed version history.

## 📄 License

This project is proprietary software. All rights reserved.

---

**HealthOrbit UAE** - Transforming Healthcare Through Technology