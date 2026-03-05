// Career start date: September 1, 2022
const CAREER_START = new Date(2022, 8, 1) // Month is 0-indexed (8 = September)

export function getYearsOfExperience() {
    const now = new Date()
    const diffMs = now - CAREER_START
    const years = Math.floor(diffMs / (1000 * 60 * 60 * 24 * 365.25))
    return `${years}+`
}
