function loadTrees() {
    fetch("/trees")
        .then(res => res.json())
        .then(data => {
            const treeList = document.getElementById("treeList");
            treeList.innerHTML = "";

            data.forEach((tree, index) => {
                const li = document.createElement("li");

                li.innerHTML = `
                ${tree.treeName} - ${tree.location} - ${tree.count}
                <button onclick="deleteTree(${index})">Delete</button>
            `;

                treeList.appendChild(li);
            });
        });
}

// delete function
function deleteTree(index) {
    fetch(`/delete-tree/${index}`, {
            method: "DELETE"
        })
        .then(res => res.json())
        .then(data => {
            alert(data.message);
            loadTrees();
        });
}

document.getElementById("treeForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const treeName = document.getElementById("treeName").value;
    const location = document.getElementById("location").value;
    const count = document.getElementById("count").value;

    fetch("/add-tree", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ treeName, location, count })
        })
        .then(res => res.json())
        .then(data => {
            alert(data.message);
            document.getElementById("treeForm").reset();
            loadTrees(); // reload list
        });
});

// Load data when page loads
loadTrees();