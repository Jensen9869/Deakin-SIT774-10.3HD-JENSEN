const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync('app.db');

const datainsert = [
    ['Part-Time General Accountant/Bookkeeper', 'Ray White Reservoir', 'Accounting', 'parttime', '$30–$45', 'under60', 'Collins Street', -37.8160, 144.9620, 3.9, 'Last week', 
        JSON.stringify([
            { author: 'Alex M.', text: 'Good work environment, flexible hours.' },
            { author: 'Sarah K.', text: 'Nice team but pay is a bit low.' }
        ])
    ],
    ['Accounts Payable Officer - Part-time', 'Prime100 Pty Ltd', 'Accounting', 'fulltime', '$85k - $105k', '90to120', 'Docklands', -37.8189, 144.9430, 3.8, '5 days ago',
        JSON.stringify([
            { author: 'Jamie R.', text: 'Very supportive management.' },
            { author: 'Pat L.', text: 'Great benefits and friendly colleagues.' },
            { author: 'Chris T.', text: 'Interview was straightforward.' }
        ])
    ],
    ['Accounting Assistant', 'Wesbury Sewell Chartered Accountants', 'Accounting', 'casual', '$75k - $85k', '60to90', 'St Kilda', -37.8676, 144.9796, 4.0, '18 days ago',
        JSON.stringify([
            { author: 'James P.', text: 'Great location near the beach.' },
            { author: 'Chloe R.', text: 'Friendly staff, good learning opportunity.' }
        ])
    ],
    ['Trainee Finance Broker', 'Speaking finance', 'Banking', 'fulltime', '$50k - $60k', 'under60', 'South Yarra', -37.8390, 144.9930, 4.3, '10 days ago',
        JSON.stringify([
            { author: 'Mia T.', text: 'Good entry-level role, lots of training provided.' },
            { author: 'Ben L.', text: 'Management is supportive for new starters.' },
            { author: 'Zoe C.', text: 'Pay is low but great for building experience.' }
        ])
    ],
    ['Customer Service Officer', 'Bank of Sydney', 'Banking', 'fulltime', '$80k - $90k', '60to90', 'Footscray', -37.8010, 144.9000, 4.8, '2 days ago',
        JSON.stringify([
            { author: 'Jamie R.', text: 'Very supportive management.' },
            { author: 'Pat L.', text: 'Great benefits and friendly colleagues.' },
            { author: 'Chris T.', text: 'Interview was straightforward, relaxed atmosphere.' }
        ])
    ],
    ['Lending Administration Assistant', 'Ploomo', 'Banking', 'parttime', '$40–$55', 'under60', 'Sunshine', -37.7880, 144.8310, 4.5, '12 days ago', 
        JSON.stringify([
            { author: 'Anna G.', text: 'Good work-life balance for part-time.' },
            { author: 'Mark F.', text: 'Team is very helpful and collaborative.' }
        ])
    ],
    ['Traffic Control Coordinator', 'BBC Traffic Victoria', 'Construction', 'fulltime', '$86k', '60to90', 'Brunswick', -37.7676, 144.9591, 3.0, '17 days ago', 
        JSON.stringify([
            { author: 'Steve H.', text: 'Physically demanding but good pay.' },
            { author: 'Dan B.', text: 'Long hours, not suitable for everyone.' }
        ])
    ],
    ['Traffic Controller', 'Utilities Traffic Management', 'Construction', 'parttime', '$36.26 – $40', 'under60', 'Northcote', -37.7740, 145.0010, 3.9, '15 days ago',
        JSON.stringify([
            { author: 'Jake N.', text: 'Good casual work, easy to pick up shifts.' },
            { author: 'Tony A.', text: 'Outdoor work, need to be comfortable in all weather.' }
        ])
    ],
    ['Front End Loader Operator', 'Fetch Recruitment', 'Construction', 'contract', '$40', 'under60', 'Camberwell', -37.8330, 145.0590, 4.2, '5 days ago', 
        JSON.stringify([
            { author: 'Mike D.', text: 'Contract work is steady, recruiter is responsive.' },
            { author: 'Paul V.', text: 'Good pay rate for contract position.' }
        ])
    ],
    ['Mechatronic Engineer Intern', 'ALG Group Services Pty Limited', 'Engineering', 'parttime', '$60', 'under60', 'Balwyn', -37.8100, 145.0850, 3.7, '11 days ago', 
        JSON.stringify([
            { author: 'Kevin L.', text: 'Great exposure for engineering students.' },
            { author: 'Sophie T.', text: 'Hands-on experience, good mentorship.' }
        ])
    ],
    ['Graduate Mechanical Engineer', 'Ecocanopy Australia', 'Engineering', 'fulltime', '70k - 75k', '60to90', 'Box Hill', -37.8196, 145.1240, 3.8, '20 days ago', 
        JSON.stringify([
            { author: 'Nathan C.', text: 'Good grad program, learn a lot in first year.' },
            { author: 'Grace W.', text: 'Interesting projects, green energy focus.' }
        ])
    ],
    ['Graduate Technical Engineer', 'Kubota Australia Pty Ltd', 'Engineering', 'fulltime', '$85k - $105k', '90to120', 'Moonee Ponds', -37.7660, 144.9200, 3.7, '18 days ago', 
        JSON.stringify([
            { author: 'Liam O.', text: 'Good salary for a grad role.' },
            { author: 'Ella B.', text: 'Interview had both technical and behavioural questions.' }
        ])
    ],
    ['Pick Packer', 'The Fish Factory', 'Manufacturing', 'parttime', '$34', 'under60', 'Flemington', -37.7900, 144.9270, 4.0, '4 days ago', 
        JSON.stringify([
            { author: 'Sam J.', text: 'Easy work, good for extra income.' },
            { author: 'Amy P.', text: 'Cold environment, dress warmly.' }
        ])
    ],
    ['Warehouse Assistant', 'Brand Assembly Pty Ltd', 'Manufacturing', 'contract', '$45 – $50', 'under60', 'Seddon', -37.8130, 144.8820, 4.0, '13 days ago', 
        JSON.stringify([
            { author: 'Josh R.', text: 'Contract is reliable, easy to extend.' },
            { author: 'Lucy M.', text: 'Good team atmosphere in the warehouse.' }
        ])
    ],
    ['Picker', 'Australian Vending Company', 'Manufacturing', 'casual', '$33 – $34', 'under60', 'Malvern', -37.8570, 145.0270, 4.6, '18 days ago', 
        JSON.stringify([
            { author: 'Tyler K.', text: 'Flexible casual shifts, easy to manage with study.' },
            { author: 'Isla F.', text: 'Friendly supervisors, no pressure environment.' }
        ])
    ],
    ['Entry Level Sales Representative', 'Harver Pty Ltd', 'Sales', 'casual', '$45', 'under60', 'Oakleigh', -37.8990, 145.0890, 3.6, '14 days ago', 
        JSON.stringify([
            { author: 'Oscar N.', text: 'Good for building sales skills from scratch.' },
            { author: 'Ruby H.', text: 'Commission based, income can vary a lot.' }
        ])
    ],
    ['Sales Ambassadors', 'Oxford Shop', 'Sales', 'casual', '$50', 'under60', 'Kew', -37.8060, 145.0280, 4.8, 'Last week', 
        JSON.stringify([
            { author: 'Violet C.', text: 'Love the brand, great staff discount.' },
            { author: 'Finn A.', text: 'Busy on weekends but team is supportive.' },
            { author: 'Rose T.', text: 'Very positive work environment.' }
        ])
    ],
    ['Retail Sales Advisor', 'My Dream Cake', 'Sales', 'parttime', '$33 – $35', 'under60', 'Malvern', -37.8570, 145.0270, 4.7, '10 days ago', 
        JSON.stringify([
            { author: 'Daisy L.', text: 'Lovely small business, very welcoming owner.' },
            { author: 'Hugo S.', text: 'Great for cake lovers, always fresh products.' }
        ])
    ]
]

db.exec(`
    CREATE TABLE IF NOT EXISTS job (
        id  INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        company TEXT NOT NULL,
        classification TEXT NOT NULL,
        workType TEXT NOT NULL,
        pay TEXT NOT NULL,
        payRange TEXT NOT NULL,
        location TEXT NOT NULL,
        lat REAL NOT NULL,
        lng REAL NOT NULL,
        rating REAL NOT NULL,
        listed TEXT NOT NULL,
        comments TEXT
    )
    `);

try {
    const stmt = db.prepare(
        "INSERT INTO job (title, company, classification, workType, pay, payRange, location, lat, lng, rating, listed, comments) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );

    for (const data of datainsert){
        stmt.run(...data);
    }

    console.log ("Database seeded successfully!");

}catch (e) {
    console.error("Database seed error: " + e.message);
    process.exit(1);
}