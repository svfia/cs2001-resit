# 🌱 Plastic Waste Tracker

A full-stack application for tracking plastic waste consumption and promoting sustainability. Built with Spring Boot backend and React frontend.

## 🚀 Features

- **User Authentication**: Secure JWT-based authentication
- **Waste Tracking**: Add and categorize plastic waste entries
- **Weekly Analytics**: Visual charts and statistics
- **Sustainability Tips**: Personalized recommendations
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Tech Stack

### Backend
- **Spring Boot 3.2.0** - Java framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Database operations
- **H2 Database** - In-memory database
- **JWT** - Token-based authentication
- **Maven** - Dependency management

### Frontend
- **React 18** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Chart.js** - Data visualization
- **CSS3** - Styling and animations

## 📋 Prerequisites

- Java 17 or higher
- Node.js 16 or higher
- npm or yarn

## 🚀 Getting Started

### Backend Setup

1. **Navigate to the project directory:**
   ```bash
   cd "project 5"
   ```

2. **Run the Spring Boot application:**
   ```bash
   mvn spring-boot:run
   ```

3. **Verify the backend is running:**
   - Backend will be available at: `http://localhost:8080`
   - H2 Database Console: `http://localhost:8080/h2-console`
     - JDBC URL: `jdbc:h2:mem:testdb`
     - Username: `sa`
     - Password: `password`

### Frontend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Access the application:**
   - Frontend will be available at: `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Waste Tracking (requires authentication)
- `POST /api/waste/add` - Add waste entry
- `GET /api/waste/summary` - Get weekly summary

## 🎯 Usage

1. **Register/Login**: Create an account or sign in
2. **Add Waste Entries**: Track your plastic waste by category and weight
3. **View Analytics**: See weekly summaries with charts and trends
4. **Get Tips**: Receive personalized sustainability recommendations

## 🎨 Features

### Dashboard
- **Weekly Summary**: Total waste, category breakdown, and trends
- **Interactive Charts**: Doughnut and bar charts for data visualization
- **Quick Actions**: Easy access to add entries and refresh data
- **Sustainability Tips**: Personalized recommendations based on your data

### Waste Categories
- Bottle
- Bag
- Wrapper
- Container
- Straw
- Cup
- Other

## 🔧 Configuration

### Backend Configuration (`application.properties`)
- Database: H2 in-memory
- JWT Secret: Configured for development
- Server Port: 8080

### Frontend Configuration
- API Base URL: `http://localhost:8080/api`
- Proxy: Configured for development

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🔒 Security

- JWT token-based authentication
- Password encryption with BCrypt
- Protected API endpoints
- Automatic token refresh handling

## 🚀 Deployment

### Backend Deployment
- Build: `mvn clean package`
- Run: `java -jar target/plastic-waste-tracker-0.0.1-SNAPSHOT.jar`

### Frontend Deployment
- Build: `npm run build`
- Deploy the `build` folder to your web server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🌍 Environmental Impact

By tracking your plastic waste, you can:
- Identify your biggest sources of plastic waste
- Make informed decisions about consumption
- Reduce your environmental footprint
- Contribute to a more sustainable future

---

**Made with ❤️ for a sustainable future**