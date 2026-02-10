# Scalable Task Management Web Application

A full-stack task management application built with React, TypeScript, Vite, and Supabase. Features JWT-based authentication, protected routes, real-time database operations, and a responsive dashboard with comprehensive CRUD functionality.

## Features

### Authentication & Security
- Email/password authentication with JWT tokens
- Secure password hashing (handled by Supabase Auth)
- Protected routes requiring authentication
- Row Level Security (RLS) policies ensuring users can only access their own data
- Client-side and server-side validation
- Automatic session management

### Dashboard Features
- User profile display with statistics
- Complete CRUD operations for tasks
- Real-time task updates
- Search functionality across task titles and descriptions
- Advanced filtering by status and priority
- Task prioritization (low, medium, high)
- Task status tracking (pending, in_progress, completed)
- Due date management
- Inline task editing
- Task deletion with confirmation
- Completion rate visualization

### UI/UX
- Fully responsive design using TailwindCSS
- Clean, modern interface with thoughtful animations
- Loading states and error handling
- Form validation with user feedback
- Mobile-first approach
- Accessible color schemes

## Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Styling
- **Lucide React** - Icons

### Backend & Database
- **Supabase** - Backend-as-a-Service
  - PostgreSQL database
  - Authentication service
  - Row Level Security
  - RESTful API
  - Real-time subscriptions

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx   # Main dashboard view
│   ├── Login.tsx       # Login page with validation
│   ├── Register.tsx    # Registration page
│   ├── ProtectedRoute.tsx  # Route guard
│   ├── TaskList.tsx    # Task list with search/filter
│   ├── TaskItem.tsx    # Individual task card
│   ├── TaskForm.tsx    # Task creation form
│   └── UserProfile.tsx # User profile and statistics
├── contexts/           # React context providers
│   └── AuthContext.tsx # Authentication state management
├── hooks/              # Custom React hooks
│   └── useTasks.ts     # Task CRUD operations
├── lib/               # Utilities and configurations
│   └── supabase.ts    # Supabase client and types
├── App.tsx            # Main app component with routing
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## Database Schema

### Tasks Table
```sql
- id: uuid (primary key)
- user_id: uuid (foreign key to auth.users)
- title: text (required)
- description: text
- status: 'pending' | 'in_progress' | 'completed'
- priority: 'low' | 'medium' | 'high'
- due_date: timestamptz (optional)
- created_at: timestamptz
- updated_at: timestamptz (auto-updated)
```

### Security Policies
All tables use Row Level Security (RLS) with policies ensuring:
- Users can only SELECT their own data
- Users can only INSERT data linked to their user_id
- Users can only UPDATE their own data
- Users can only DELETE their own data

## API Operations

### Authentication
- `signUp(email, password)` - Create new user account
- `signIn(email, password)` - Authenticate user
- `signOut()` - End user session
- `getSession()` - Retrieve current session

### Tasks
- `fetchTasks()` - Get all tasks for authenticated user
- `createTask(task)` - Create new task
- `updateTask(id, updates)` - Update existing task
- `deleteTask(id)` - Delete task

All operations use Supabase's JavaScript client with automatic JWT token handling.

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Supabase account and project

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
```

3. Environment variables are pre-configured in `.env`:
```env
VITE_SUPABASE_URL=<your-supabase-url>
VITE_SUPABASE_ANON_KEY=<your-anon-key>
```

4. Database is already set up with migrations applied

5. Run the development server:
```bash
npm run dev
```

6. Build for production:
```bash
npm run build
```

## Validation

### Client-Side Validation
- Email format validation using regex
- Password length requirements (minimum 6 characters)
- Password confirmation matching
- Required field validation
- Task title minimum length (3 characters)
- Real-time error feedback

### Server-Side Validation
- Database constraints (NOT NULL, CHECK constraints)
- Foreign key validation
- Row Level Security enforcement
- JWT token validation

## Scalability Considerations

### Current Architecture Benefits
1. **Stateless Authentication**: JWT tokens allow horizontal scaling without session stores
2. **Database Indexing**: Indexes on user_id, status, and created_at for fast queries
3. **Client-Side Rendering**: Reduces server load, enables edge deployment
4. **Component Modularity**: Easy to split into micro-frontends
5. **Type Safety**: TypeScript reduces runtime errors in production

### Production Scaling Recommendations

#### Frontend Scaling
1. **CDN Deployment**: Deploy static assets to CDN (Vercel, Netlify, Cloudflare)
2. **Code Splitting**: Implement lazy loading for routes
3. **Image Optimization**: Add image compression and lazy loading
4. **Bundle Analysis**: Regularly analyze and optimize bundle size
5. **Caching Strategy**: Implement service workers for offline support

#### Backend Scaling
1. **Database Optimization**:
   - Add more indexes based on query patterns
   - Implement database connection pooling
   - Consider read replicas for heavy read workloads
   - Archive old completed tasks

2. **API Layer**:
   - Implement rate limiting
   - Add request caching with Redis
   - Use GraphQL for flexible queries
   - Implement pagination for large datasets

3. **Real-time Features**:
   - Use Supabase real-time subscriptions sparingly
   - Implement optimistic UI updates
   - Add WebSocket connection management

4. **Monitoring & Observability**:
   - Implement error tracking (Sentry)
   - Add performance monitoring
   - Set up logging and alerting
   - Track key metrics (response times, error rates)

5. **Security Enhancements**:
   - Add CSRF protection
   - Implement rate limiting per user
   - Add IP-based throttling
   - Regular security audits
   - Content Security Policy headers

6. **Infrastructure**:
   - Container orchestration (Kubernetes)
   - Load balancing
   - Auto-scaling policies
   - Multi-region deployment
   - Disaster recovery plan

### Migration Path for Growth
1. **Phase 1** (Current): Single database, client-side rendering
2. **Phase 2**: Add caching layer, implement pagination
3. **Phase 3**: Microservices for complex features
4. **Phase 4**: Multi-region deployment, advanced analytics

## Testing Recommendations

### Unit Tests
- Component testing with React Testing Library
- Hook testing with @testing-library/react-hooks
- Utility function tests

### Integration Tests
- Authentication flow testing
- CRUD operation testing
- Form validation testing

### E2E Tests
- Full user journey testing with Playwright or Cypress
- Cross-browser compatibility testing

## Security Best Practices Implemented

1. Environment variables for sensitive data
2. JWT token-based authentication
3. Row Level Security in database
4. Password hashing (bcrypt via Supabase)
5. HTTPS enforcement in production
6. Input sanitization and validation
7. Prepared statements preventing SQL injection
8. CORS configuration

## Performance Optimizations

1. Component-level code organization
2. React hooks for efficient state management
3. Tailwind CSS for minimal CSS bundle
4. Vite for fast builds and HMR
5. Database indexes for query optimization
6. Lazy loading potential for routes
7. Optimistic UI updates

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## License

This project is part of a technical assessment and is for demonstration purposes.

## Contact

For questions or issues, please contact the development team.
