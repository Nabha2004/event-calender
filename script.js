const getUniqueId = (() => {
  let id = 0;
  return () => ++id;
})();

let events = [];

document.getElementById("eventForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!title || !date || !time) {
    alert("Please fill in all fields.");
    return;
  }

  const eventDate = new Date(date + "T" + time);
  const now = new Date();
  if (eventDate < now) {
    alert("Please choose a future date/time.");
    return;
  }

  const newEvent = {
    title,
    date,
    time,
    id: getUniqueId()
  };

  events.push(newEvent);
  displayEvents(events);
  const timeUntilEvent = eventDate.getTime() - now.getTime() - 10000;
  if (timeUntilEvent > 0) {
    setTimeout(() => {
      alert(`Upcoming Event: ${title} at ${time}`);
    }, timeUntilEvent);
  }

  this.reset();
});

function displayEvents(eventArray) {
  const list = document.getElementById("eventList");
  list.innerHTML = "";
  eventArray.forEach(ev => {
    const li = document.createElement("li");
    li.classList.add("event-item");
    const formattedDate = new Date(ev.date + "T" + ev.time)
      .toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
    li.textContent = `${ev.title} — ${formattedDate}`;
    list.appendChild(li);
  });
}

document.getElementById("filterBtn").addEventListener("click", () => {
  const filterDate = document.getElementById("filterDate").value;
  if (!filterDate) {
    alert("Please select a date to filter.");
    return;
  }
  const filtered = events.filter(ev => ev.date === filterDate);
  displayEvents(filtered);
});
