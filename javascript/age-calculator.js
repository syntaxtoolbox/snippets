function calculateAge(birthDate) {
    const today = new Date();

    if (isNaN(birthDate.getTime())) {
        return "Invalid birthdate provided";
    }

    if (birthDate > today) {
        return "Birthdate cannot be in the future";
    }

    // Calculate age in years, months, and days
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months -= 1;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += Math.max(prevMonth.getDate(), birthDate.getDate() - 1);
    }

    if (months < 0) {
        years -= 1;
        months += 12;
    }

    const yearText = years === 1 ? 'year' : 'years';
    const monthText = months === 1 ? 'month' : 'months';
    const dayText = days === 1 ? 'day' : 'days';

    return `You are ${years} ${yearText} ${months} ${monthText} and ${days} ${dayText} old.`;
}

// Change this to your birthdate (months start at 0, so 6 is July)
const birthDate = new Date(1997, 6, 18);

// Calculate and display age
const result = calculateAge(birthDate);
console.log(result);
