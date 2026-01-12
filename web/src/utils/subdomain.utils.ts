export const getSubdomain = () => {
    const hostname = window.location.hostname // e.g. sporting.localhost
    const parts = hostname.split('.')
    if (parts.length > 2) {
        // e.g. team.localhost.com -> [team, localhost, com]
        return parts[0]
    }

    if (parts.length === 2 && parts[1] === 'localhost') {
        return parts[0]
    }

    return null
}