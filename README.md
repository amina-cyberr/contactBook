A simple and efficient contact management application built with HTML, CSS, and JavaScript that allows users to store and manage their contacts with persistent data storage.

📋 Features
Add New Contacts: Easily add contacts with name, email, phone number, and category

Contact Categories: Organize contacts by categories (Family, Friends, Work, etc.)

Persistent Storage: Contacts are saved in the browser's local storage - your data remains even after refreshing the page

Contact List: View all contacts in a clean, organized table format

Actions: Manage contacts with built-in action buttons

🚀 Live Demo
https://amina-cyberr.github.io/contactBook/

💻 Technologies Used
HTML5

CSS3

Vanilla JavaScript

Local Storage API for data persistence

📝 How It Works
Data Persistence
The application uses the browser's localStorage to save all contact data. This means:

Your contacts are automatically saved

Data persists after page refresh

No backend server required

All data stays in your browser

Adding a Contact
Fill in the contact details (Name, Email, Phone)

Select a category from the dropdown

Click "Add Contact"

The contact appears immediately in the contact list

Data is automatically saved to localStorage

Viewing Contacts
All saved contacts are displayed in a table format showing:

Name

Email Address

Phone Number

Category

Action buttons (Edit/Delete)

🛠️ Installation
Clone the repository:

bash
git clone https://github.com/yourusername/contact-book.git
Open index.html in your browser

No additional setup required - it's a static web application!

📁 Project Structure
text
contact-book/
│
├── index.html          # Main HTML file
├── style.css           # CSS styles
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
🔧 Customization
Adding Categories
You can modify the category options in the HTML select element:

html
<select id="category">
    <option value="Family">Family</option>
    <option value="Friends">Friends</option>
    <option value="Work">Work</option>
    <!-- Add more categories here -->
</select>
Styling
The application uses CSS for styling. You can customize:

Colors and themes in the style.css file

Layout and spacing

Font styles

📱 Responsive Design
The contact book is fully responsive and works on:

Desktop computers

Tablets

Mobile phones

🔒 Privacy Note
All contact data is stored locally in your browser. No data is sent to any server or third party. Your contacts remain private and secure.

🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

📄 License
This project is open source and available under the MIT License.

✨ Future Enhancements
□ Edit contact functionality
□ Delete contact functionality
□ Search/filter contacts
□ Export contacts as CSV
□ Import contacts from CSV
□ Dark mode toggle
□ Contact sorting options
□ Phone number formatting
👨‍💻 Author
Amina Sajid

