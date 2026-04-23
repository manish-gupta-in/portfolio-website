export interface Certificate {
    id: string
    title: string
    image: string
}

export const certificates: Certificate[] = [
    { id: 'bootcamp-certi', title: 'Bootcamp Certi', image: 'bootcamp certi.png' },
    { id: 'certificate-20221001558329', title: 'Certificate 20221001558329', image: 'certificate_20221001558329.png' },
    { id: 'certificate-6b5975c1fe324250b3a69f54c774750a', title: 'Certificate 6b5975c1fe324250b3a69f54c774750a', image: 'Certificate-6b5975c1fe324250b3a69f54c774750a.png' },
    { id: 'certificate-fdp-malware-analysis', title: 'Certificate FDP Malware Analysis Data Science NITP', image: 'Certificate_FDP_Malware_Analysis_Data_Science_NITP_40 (1).png' },
    { id: 'certificate-opju-national-cyber', title: 'Certificate for OPJU National Cyber Security', image: 'Certificate for Manish Gupta for _OPJU National Cyber Securit..._.png' },
    { id: 'certificate-masterclass-session-3', title: 'Certificate of Participation Masterclass Session 3', image: 'Certificate of Participation Manish Gupta _ Masterclass Session 3.png' },
    { id: 'co-convenor-technorollix', title: 'Co Convenor Technorollix', image: 'Co_Convenor_Technorollix.jpg' },
    { id: 'completion-certificate-ai-students', title: 'Completion Certificate AI for Students', image: 'Completion Certificate AI for Students_ Build Your our Own Generative AI Model_.png' },
    { id: 'crypto-university-participation', title: 'Crypto University Participation Certificate', image: 'Crypto University Participation Certificate_Manish Gupta.png' },
    { id: 'fice-intel-certi-data-science', title: 'FICE INTEL Certi Data Science Using Python Programming', image: 'FICE INTEL Certi - Data Science Using Python Programming.png' },
    { id: 'ieee-otcon-volunteer', title: 'IEEE OTCON Volunteer', image: 'IEEE_OTCON_Volunteer_Manish Gupta.png' },
    { id: 'internet-of-things-iot', title: 'Internet of Things IoT', image: 'Internet_of_Things_IoT.png' },
    { id: 'introduction-to-cybersecurity', title: 'Introduction to Cybersecurity', image: 'Introduction_to_Cybersecurity_Badge20230703-28-d9z8rs.png' },
    { id: 'ipr-event', title: 'IPR EVENT', image: 'IPR_EVENT.png' },
    { id: 'certificate-bharat-intern', title: 'Certificate Bharat Intern', image: 'Manish Gupta_Certificate_Bharat_Intern.png' },
    { id: 'jspl-internship-certificate', title: 'JSPL Internship Certificate', image: 'Manish_Gupta_JSPL_Internship_Certificate.png' },
    { id: 'memieee500', title: 'MEMIEEE500', image: 'Manish_Gupta_MEMIEEE500.png' },
    { id: 'participation-certificate-ai-students', title: 'Participation Certificate AI for Students', image: 'Participation Certificate AI for Students_ Build Your our Own Generative AI Model_.png' },
    { id: 'prodigy-internship-certificate', title: 'Prodigy Internship Certificate', image: 'Prodigy_Internship_Certificate.png' },
    { id: 'webinar-certificate', title: 'Webinar Certificate', image: 'Webinar_Certificate (6184).png' },
]

export const getCertificateById = (id: string) => {
    return certificates.find(cert => cert.id === id)
}

export const getCertificateIds = () => {
    return certificates.map(cert => cert.id)
}
