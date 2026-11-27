
export const getTickets = () => {
  try {
    const storedTickets = localStorage.getItem("tickets");

    if (!storedTickets) {
      return [];
    }

    const parsedTickets = JSON.parse(storedTickets);

    return Array.isArray(parsedTickets) ? parsedTickets : [];
  } catch (error) {
    console.error("Failed to load tickets:", error);
    return [];
  }
};

export const saveTickets = (tickets) => {
  try {
    localStorage.setItem("tickets", JSON.stringify(tickets));
    return true;
  } catch (error) {
    console.error("Failed to save tickets:", error);
    return false;
  }
};
