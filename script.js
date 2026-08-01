// Initialize complaints from localStorage or use default data
let complaints = JSON.parse(localStorage.getItem('villageComplaints')) || [
  { id: 'CMP-001', userId: 'user001', userName: 'citizen', userPhone: '9876543210', category: 'Water Supply', details: 'No water in the east block for 3 days.', status: 'pending' },
  { id: 'CMP-002', userId: 'user002', userName: 'Sunita Devi', userPhone: '9876543211', category: 'Road Repair', details: 'Main village road has many potholes.', status: 'progress' },
  { id: 'CMP-003', userId: 'user003', userName: 'Manoj Singh', userPhone: '9876543212', category: 'Sanitation', details: 'Dumping area needs cleaning.', status: 'solved' },
];

// Save complaints to localStorage
function saveComplaints() {
  localStorage.setItem('villageComplaints', JSON.stringify(complaints));
}

// Add new complaint
function addComplaint(userId, userName, userPhone, category, details) {
  const complaintId = 'CMP-' + String(complaints.length + 1).padStart(3, '0');
  
  const newComplaint = {
    id: complaintId,
    userId: userId,
    userName: userName,
    userPhone: userPhone,
    category: category,
    details: details,
    status: 'pending',
    date: new Date().toLocaleDateString()
  };

  complaints.push(newComplaint);
  saveComplaints();
  
  return newComplaint;
}

function renderAdminTable() {
  const tbody = document.querySelector('#complaintsTable tbody');
  if (!tbody) return;

  tbody.innerHTML = '';

  complaints.forEach((complaint, index) => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${complaint.id}</td>
      <td>${complaint.userName}</td>
      <td>${complaint.userPhone}</td>
      <td>${complaint.category}</td>
      <td>${complaint.details}</td>
      <td>
        <select data-index="${index}">
          <option value="pending" ${complaint.status === 'pending' ? 'selected' : ''}>Pending</option>
          <option value="progress" ${complaint.status === 'progress' ? 'selected' : ''}>In Progress</option>
          <option value="solved" ${complaint.status === 'solved' ? 'selected' : ''}>Solved</option>
        </select>
        <span class="status-pill status-${complaint.status}">${complaint.status === 'progress' ? 'In Progress' : complaint.status.charAt(0).toUpperCase() + complaint.status.slice(1)}</span>
      </td>
    `;

    tbody.appendChild(row);
  });
}

function updateStatusPill(select) {
  const row = select.closest('tr');
  const pill = row.querySelector('.status-pill');
  const status = select.value;
  pill.textContent = status === 'progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1);
  pill.className = `status-pill status-${status}`;
}

// Initialize admin table if it exists
if (document.querySelector('#complaintsTable tbody')) {
  renderAdminTable();
}

document.addEventListener('change', (event) => {
  const select = event.target;

  if (select.matches('#complaintsTable select')) {
    const index = parseInt(select.dataset.index, 10);
    const status = select.value;
    complaints[index].status = status;
    saveComplaints();
    updateStatusPill(select);
  }
});

// Handle forms
const complaintForm = document.getElementById('complaintForm');
const statusForm = document.getElementById('statusForm');

if (complaintForm) {
  complaintForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const user = getCurrentUser();
    if (!user) {
      alert('Please login first.');
      window.location.href = 'login.html';
      return;
    }

    const name = document.getElementById('userName').value.trim();
    const phone = document.getElementById('userPhone').value.trim();
    const category = document.getElementById('complaintCategory').value;
    const description = document.getElementById('complaintDescription').value.trim();

    if (!category || !description) {
      alert('Please fill all fields.');
      return;
    }

    const newComplaint = addComplaint(user.id, name, phone, category, description);
    
    const msg = document.getElementById('complaintMsg');
    msg.style.display = 'block';
    msg.innerHTML = '<strong>Success:</strong> Your complaint has been registered. Complaint ID: ' + newComplaint.id;
    
    complaintForm.reset();
    document.getElementById('userName').value = name;
    document.getElementById('userPhone').value = phone;
  });
}

if (statusForm) {
  statusForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const complaintId = document.querySelector('#statusForm input').value.trim();
    const complaint = complaints.find(c => c.id === complaintId);

    const statusBox = document.getElementById('statusBox');
    if (complaint) {
      const statusText = complaint.status === 'progress' ? 'In Progress' : complaint.status.charAt(0).toUpperCase() + complaint.status.slice(1);
      statusBox.innerHTML = '<strong>Complaint ID ' + complaint.id + ':</strong> Status is <strong>' + statusText + '</strong>. Details: ' + complaint.details;
    } else {
      statusBox.innerHTML = '<strong>Error:</strong> Complaint not found. Please check the ID.';
    }
  });
}

