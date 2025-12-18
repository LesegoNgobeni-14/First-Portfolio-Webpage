function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.style.display = 'none';
    });

    if (document.getElementById(sectionId)) {
        document.getElementById(sectionId).style.display = 'block';
    }
}
