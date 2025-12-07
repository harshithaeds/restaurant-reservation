/**
 * 🧠 Data Structure: Node
 * Represents a single reservation in the list.
 */
class Node {
    constructor(name, size) {
        this.name = name;
        this.size = size;
        this.next = null; // Pointer to the next node
    }
}

/**
 * 🧠 Data Structure: LinkedList
 * Manages the chain of reservations.
 */
class LinkedList {
    constructor() {
        this.head = null; // The start of the list
        this.length = 0;
    }

    // ADD: Append to the end of the list
    add(name, size) {
        const newNode = new Node(name, size);

        // Case 1: List is empty
        if (!this.head) {
            this.head = newNode;
        } else {
            // Case 2: List has items, traverse to the end
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            // Link the last node to the new node
            current.next = newNode;
        }
        this.length++;
        return true;
    }

    // REMOVE: Delete first occurrence by Name
    remove(name) {
        if (!this.head) return false; // List is empty

        // Case 1: Removing the Head node
        if (this.head.name.toLowerCase() === name.toLowerCase()) {
            this.head = this.head.next;
            this.length--;
            return true;
        }

        // Case 2: Removing from middle or tail
        let current = this.head;
        let previous = null;

        while (current && current.name.toLowerCase() !== name.toLowerCase()) {
            previous = current;
            current = current.next;
        }

        // If found
        if (current) {
            previous.next = current.next; // Unlink the node
            this.length--;
            return true;
        }

        // Not found
        return false;
    }

    // Helper: Convert list to an array of objects for easier rendering
    getAll() {
        const nodes = [];
        let current = this.head;
        while (current) {
            nodes.push({ name: current.name, size: current.size });
            current = current.next;
        }
        return nodes;
    }
    
    isEmpty() {
        return this.length === 0;
    }
}

// --- DOM Interaction Logic ---

// Initialize the Data Structure
const reservationList = new LinkedList();

// DOM Elements
const nameInput = document.getElementById('customerName');
const sizeInput = document.getElementById('partySize');
const messageBox = document.getElementById('messageBox');
const displayArea = document.getElementById('reservationDisplay');

// Buttons
document.getElementById('addBtn').addEventListener('click', addReservation);
document.getElementById('cancelBtn').addEventListener('click', cancelReservation);
document.getElementById('showBtn').addEventListener('click', renderList);

// Helper: Show status messages
function showMessage(msg, type) {
    messageBox.textContent = msg;
    messageBox.className = `message msg-${type}`;
    // Clear message after 3 seconds
    setTimeout(() => {
        messageBox.textContent = '';
        messageBox.className = 'message';
    }, 3000);
}

// 1. ADD Functionality
function addReservation() {
    const name = nameInput.value.trim();
    const size = sizeInput.value;

    if (!name || !size) {
        showMessage("Please enter both Name and Party Size.", "error");
        return;
    }

    reservationList.add(name, size);
    
    showMessage(`✅ Reservation added for ${name}.`, "success");
    
    // Clear inputs
    nameInput.value = '';
    sizeInput.value = '';
    
    // Auto-refresh the list
    renderList();
}

// 2. REMOVE Functionality
function cancelReservation() {
    const name = nameInput.value.trim();

    if (!name) {
        showMessage("Please enter the Name to cancel.", "error");
        return;
    }

    const isRemoved = reservationList.remove(name);

    if (isRemoved) {
        showMessage(`❌ Reservation for ${name} cancelled.`, "info");
        nameInput.value = ''; // Clear input only on success
        renderList();
    } else {
        showMessage(`⚠️ Reservation for ${name} not found.`, "error");
    }
}

// 3. RENDER Functionality
function renderList() {
    displayArea.innerHTML = ''; // Clear current display

    if (reservationList.isEmpty()) {
        displayArea.innerHTML = '<div class="empty-state">The waiting list is empty.</div>';
        return;
    }

    const allReservations = reservationList.getAll();

    allReservations.forEach((res, index) => {
        const card = document.createElement('div');
        card.className = 'node-card';
        
        // Add specific styling for the Head of the list
        if (index === 0) {
            card.style.borderLeftColor = '#2ecc71'; // Green for head
        }

        card.innerHTML = `
            <div class="node-info">
                <strong>${res.name}</strong>
                <span>Party of ${res.size}</span>
            </div>
            <div class="node-index">#${index + 1}</div>
        `;

        displayArea.appendChild(card);
    });
}