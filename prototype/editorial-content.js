(()=>{
const experiences = {
  "sunlight": {
    "website": "https://www.sunlightgroupny.com/",
    "kind": "work",
    "title": "Marketing Analyst",
    "organization": "Sunlight Development",
    "kicker": "EXPERIENCE / NEW YORK",
    "dates": "Jan 2025 – Present",
    "location": "New York, NY",
    "lead": "Connecting sales performance, competitive intelligence and smarter business operations.",
    "chips": [
      "Sales analytics",
      "Google Sheets",
      "AI workflows",
      "Market research"
    ],
    "stats": [
      {
        "value": "10+",
        "label": "projects contributed to"
      },
      {
        "value": "~1,000",
        "label": "units tracked"
      },
      {
        "value": "AI",
        "label": "enabled operations"
      }
    ],
    "sections": [
      {
        "title": "The context",
        "text": "Contributed to 10+ development projects at Sunlight Development, with work spanning marketing analytics and cross-functional operations."
      },
      {
        "title": "What I do",
        "items": [
          "Rebuilt and implemented a Google Sheets sales tracking system across 6 projects and nearly 1,000 units, using Claude and Gemini to standardize deal pipelines and build a dynamic dashboard of unit counts and total values by project and sales status.",
          "Analyze broker and sales updates; research competitors’ unit mix, pricing, amenities, inventory and sales progress to inform positioning and messaging.",
          "Use AI tools and agents for recurring marketing monitoring, competitive research and document extraction.",
          "Coordinate with engineering, legal and project teams on condominium offering plans and amendments. Support monthly construction draw requests and purchase order tracking with project and accounting teams."
        ]
      },
      {
        "title": "The contribution",
        "text": "A shared sales-tracking system and repeatable workflows that connect commercial analysis with day-to-day project execution."
      }
    ],
    "logo": {
      "src": "assets/logos/sunlight.png",
      "name": "Sunlight Development",
      "surface": "dark",
      "url": "https://www.sunlightgroupny.com/about-us"
    }
  },
  "kuaishou": {
    "kind": "work",
    "title": "Industry Analyst Intern",
    "organization": "Kuaishou Technology",
    "kicker": "EXPERIENCE / BEIJING",
    "dates": "Mar – Jun 2023",
    "location": "Beijing, China",
    "lead": "Live-commerce and merchant platform analytics for automotive brands.",
    "chips": [
      "Tableau",
      "Excel",
      "PySpark",
      "Python",
      "XGBoost"
    ],
    "stats": [
      {
        "value": "65+",
        "label": "automotive brands"
      },
      {
        "value": "90%+",
        "label": "model accuracy"
      },
      {
        "value": "50%",
        "label": "faster reporting"
      }
    ],
    "sections": [
      {
        "title": "The context",
        "text": "Industry analysis and merchant insights for a live-commerce platform, with a focus on automotive and electric-vehicle brands."
      },
      {
        "title": "What I did",
        "items": [
          "Produced 9 weekly industry performance reports in Tableau and Excel covering partner performance, pricing and live-commerce trends for 65+ automotive brands; the work supported 20% GMV growth and approximately $5M+ in incremental revenue.",
          "Joined large datasets from multiple platform sources to inform merchant tools and incentive recommendations, contributing to 50%+ GMV growth for 65+ EV brands during the “618” shopping event.",
          "Automated an XGBoost merchant-rating model in PySpark and Python with 90%+ accuracy."
        ]
      },
      {
        "title": "The impact",
        "text": "Cut the reporting workflow from 4 hours to 2 hours, while supporting commercial teams with a consistent analytical fact base."
      }
    ],
    "logo": {
      "src": "assets/logos/kuaishou.png",
      "name": "Kuaishou Technology",
      "url": "https://www.kuaishou.com/official/material-lib"
    }
  },
  "deloitte": {
    "kind": "work",
    "title": "Business Analyst Intern",
    "organization": "Deloitte",
    "kicker": "EXPERIENCE / BEIJING",
    "dates": "Dec 2022 – Feb 2023",
    "location": "Beijing, China",
    "lead": "Turning retail platform data and user acceptance testing into product decisions.",
    "chips": [
      "SQL",
      "Business analysis",
      "UAT",
      "Retail analytics"
    ],
    "stats": [
      {
        "value": "50+",
        "label": "UAT scenarios"
      },
      {
        "value": "4",
        "label": "analytical reports"
      },
      {
        "value": "20%",
        "label": "fewer reported issues"
      }
    ],
    "sections": [
      {
        "title": "The context",
        "text": "Business analysis for a top-tier retail client’s web portal and marketing systems."
      },
      {
        "title": "What I did",
        "items": [
          "Analyzed web portal and marketing system data in SQL and authored 4 reports to guide product fixes and rollout decisions.",
          "Designed and executed more than 50 user acceptance testing scenarios."
        ]
      },
      {
        "title": "The impact",
        "text": "Contributed to a 20% reduction in reported issues and an estimated 15% increase in user retention."
      }
    ],
    "logo": {
      "src": "assets/logos/deloitte.svg",
      "name": "Deloitte",
      "url": "https://www.deloitte.com/global/en.html"
    }
  },
  "accenture": {
    "kind": "work",
    "title": "Project Data Associate Intern",
    "organization": "Accenture",
    "kicker": "EXPERIENCE / BEIJING",
    "dates": "May – Aug 2022",
    "location": "Beijing, China",
    "lead": "Building reliable data pipelines and dashboards for project leadership.",
    "chips": [
      "SQL Server",
      "ETL",
      "Tableau",
      "Team leadership"
    ],
    "stats": [
      {
        "value": "1.5M+",
        "label": "records processed"
      },
      {
        "value": "~10 hrs",
        "label": "saved each week"
      },
      {
        "value": "4+",
        "label": "Tableau dashboards"
      }
    ],
    "sections": [
      {
        "title": "The context",
        "text": "Data preparation, reporting and decision support for a project team."
      },
      {
        "title": "What I did",
        "items": [
          "Built an ETL pipeline in SQL Server that processed more than 1.5 million records, eliminating approximately 10 hours of manual work per week.",
          "Built more than 4 Tableau dashboards and led a team of 6 in presenting findings to project leadership."
        ]
      },
      {
        "title": "The impact",
        "text": "Connected a repeatable data pipeline with dashboards and clear communication for decision-makers."
      }
    ],
    "logo": {
      "src": "assets/logos/accenture.svg",
      "name": "Accenture",
      "url": "https://commons.wikimedia.org/wiki/File:Accenture.svg"
    }
  },
  "household": {
    "kind": "project",
    "title": "Household Income Analysis",
    "story_title": "Behind the household",
    "organization": "Econometric modeling",
    "kicker": "ACADEMIC PROJECT / R",
    "lead": "We compared 753 households in the Mroz data for 1975. Average family income was $2,432 higher in households where the wife reported paid work than in those where she reported zero hours.",
    "chips": [
      "R",
      "Matching",
      "Regression"
    ],
    "sections": [
      {
        "title": "How we matched households",
        "text": "We grouped households by the wife’s age, metro area status and county unemployment rate. We kept groups with both work patterns, leaving 550 households, and compared the unweighted averages."
      },
      {
        "title": "Reading the gap",
        "text": "A separate regression adjusting for metro area status and local unemployment put the gap at $2,483. Other family income can influence the decision to work, so the gap alone cannot establish causation."
      }
    ],
    "source": "course-materials",
    "summary": "How did a $2,432 income gap change when we compared similar households?"
  },
  "vision": {
    "kind": "project",
    "title": "Vegetable Image Classification",
    "story_title": "A fresh perspective",
    "organization": "Vegetable recognition",
    "kicker": "ACADEMIC PROJECT / PYTHON",
    "lead": "Our team tested five models on 15 vegetable categories. VGG16 identified 2,998 images correctly, just two more than ResNet-18.",
    "chips": [
      "Python",
      "PyTorch",
      "Computer vision"
    ],
    "sections": [
      {
        "title": "How we tested",
        "text": "We resized each image to 224 × 224 pixels and normalized its color channels. We trained on 15,000 images, used 3,000 for validation and reserved another 3,000 for testing."
      },
      {
        "title": "At the checkout",
        "text": "A wrong label could change the price a shopper pays. We also considered how a checkout system might collect purchase histories and why stores should explain how they use that data and ask for consent."
      }
    ],
    "source": "course-materials",
    "summary": "VGG16 misclassified 2 of 3,000 test images. What if that happened at checkout?"
  },
  "horses": {
    "kind": "project",
    "title": "Horse Health Analysis",
    "story_title": "Better data. Better care.",
    "organization": "Horse health analysis",
    "kicker": "ACADEMIC PROJECT / R + TABLEAU",
    "lead": "We used 1,235 horse health records to predict survival. In the abdominal distension field, a single capital letter distinguished a missing observation from a symptom recorded as absent.",
    "chips": [
      "R",
      "Tableau",
      "Random forest"
    ],
    "sections": [
      {
        "title": "Preserving the distinction",
        "text": "We recoded “None” as “Unknown” and kept “none” as a valid observation. This preserved the distinction between a missing entry and an exam that found no distension."
      },
      {
        "title": "Interpreting the prediction",
        "text": "Our random forest averaged 78.23% accuracy in 10-fold cross-validation. We also explored a limited treatment budget. Survival predictions alone cannot tell us which horses would benefit from treatment."
      }
    ],
    "source": "course-materials",
    "summary": "What would we lose by changing “None” to “none” in 1,235 horse health records?"
  },
  "walmart": {
    "kind": "project",
    "title": "Walmart Credit Card Risk",
    "story_title": "Retail risk, in view.",
    "organization": "Walmart risk analysis",
    "kicker": "ACADEMIC PROJECT / RISK MANAGEMENT",
    "lead": "In 2023, we built a dashboard for a mock board review of Walmart’s credit card partnership with Capital One. In November 2022, 99.83% of transactions posted on time against a 99.90% target.",
    "chips": [
      "ERM",
      "PESTEL",
      "Key risk indicators"
    ],
    "sections": [
      {
        "title": "What to watch",
        "text": "We compared Walmart’s rewards with Amazon’s. To spot a possible loss of loyalty, we proposed tracking cardholder churn, acquisition costs and satisfaction alongside competitors’ market share."
      },
      {
        "title": "Our recommendation",
        "text": "We recommended working with Capital One to resolve delays and monitoring service targets. If problems persisted, Walmart could weigh changing issuers against the cost and disruption for cardholders."
      }
    ],
    "source": "course-materials",
    "summary": "Why did a 99.83% on-time posting rate fall short for Walmart’s credit card?"
  },
  "duke": {
    "kind": "education",
    "title": "M.S. Quantitative Management",
    "organization": "Duke University",
    "kicker": "EDUCATION / DUKE UNIVERSITY",
    "dates": "Graduated May 2024",
    "attendance": {"start": "2023-07", "end": "2024-05"},
    "location": "Durham, NC",
    "lead": "The Fuqua School of Business · Business Analytics",
    "chips": [
      "Master of Science",
      "Quantitative Management",
      "Business Analytics"
    ],
    "sections": [
      {
        "title": "The degree",
        "text": "M.S. Quantitative Management: Business Analytics, Duke University’s Fuqua School of Business."
      },
      {
        "title": "The foundation",
        "text": "Graduate study in quantitative management and business analytics, completed in May 2024."
      }
    ]
  },
  "uibe": {
    "kind": "education",
    "title": "B.A. Economics",
    "organization": "University of International Business and Economics",
    "kicker": "EDUCATION / UIBE",
    "dates": "Graduated Jun 2023",
    "attendance": {"start": "2019-09", "end": "2023-06"},
    "location": "Beijing, China",
    "lead": "University of International Business and Economics",
    "chips": [
      "Bachelor of Arts",
      "Economics"
    ],
    "sections": [
      {
        "title": "The degree",
        "text": "B.A. Economics, University of International Business and Economics."
      },
      {
        "title": "The foundation",
        "text": "Undergraduate education in economics, completed in June 2023 in Beijing, China."
      }
    ]
  }
};
const skills = {
  "analytics": [
    "Sales & pipeline analysis",
    "A/B testing",
    "Uplift modeling",
    "Competitive research",
    "Market positioning",
    "Recurring reporting"
  ],
  "data": [
    "SQL",
    "Python",
    "R",
    "Tableau",
    "Power BI",
    "Google Sheets",
    "Excel"
  ],
  "operations": [
    "AI-assisted workflows",
    "Document extraction",
    "Requirements gathering",
    "UAT",
    "Stakeholder coordination"
  ]
};
const places = {
 seattle:{title:'Seattle',line:'A little piece of the Pacific Northwest.',region:'Washington, USA',description:'A cherry-blossom arch, the Space Needle and a little mountain silhouette.'},
 boston:{title:'Boston',line:'A city, kept in miniature.',region:'Massachusetts, USA',description:'A blue enamel city crest, with brick rooftops and a red streetcar.'},
 newyork:{title:'New York',line:'A city with a thousand little stories.',region:'New York, USA',description:'A small city postcard: warm brick, a pale sky and the skyline beyond.'},
 shenzhen:{title:'Shenzhen',line:'A memory, close to home.',region:'Guangdong, China',description:'A jade-and-gold skyline, tracing the rhythm of a growing city.'},
 chicago:{title:'Chicago',line:'Art, architecture, and a little keepsake.',region:'Illinois, USA',description:'An Art Deco keepsake, with a museum arch and a watchful lion.'},
 florida:{title:'Florida',line:'A little sunshine to take home.',region:'Florida, USA',description:'A sun-washed souvenir, with palms, sea and a little coral pink.'},

  "beijing": {
    "title": "Beijing",
    "line": "A little piece of Beijing, kept close.",
    "region": "Beijing, China",
    "description": "A blue-roofed temple, warm red columns and a little gold border."
  },
  "northcarolina": {
    "title": "North Carolina",
    "line": "Another chapter, in Carolina blue.",
    "region": "North Carolina, USA",
    "description": "A blue-and-cream keepsake, with hills, pines and a little open sky."
  },
  "sandiego": {
    "title": "San Diego",
    "line": "A little sea air to take along.",
    "region": "California, USA",
    "description": "A harbor-blue badge, with a sailboat, sea and a warm setting sun."
  },
  "sanfrancisco": {
    "title": "San Francisco",
    "line": "A city, framed in red and blue.",
    "region": "California, USA",
    "description": "A postcard-shaped keepsake with a red bridge and soft blue water."
  },
  "losangeles": {
    "title": "Los Angeles",
    "line": "A little West Coast light.",
    "region": "California, USA",
    "description": "A sunset-colored souvenir, with palms and a little golden star."
  },
  "exploring": {
    "title": "Still exploring",
    "line": "The next chapter has not been written yet.",
    "region": "Somewhere, someday.",
    "description": "Some places are still waiting to become memories.",
    "locked": true
  }

};
const topics={
  "coffee": {
    "title": "Coffee",
    "label": "SMALL RITUALS",
    "caption": "A good cup, and a little curiosity.",
    "lead": "I like making coffee, experimenting with it, and taking time to taste it.",
    "sections": [
      {
        "title": "Made slowly",
        "text": "From trying a different brew to noticing the flavors in a cup, I enjoy the small discoveries along the way."
      },
      {
        "title": "Maybe, one day",
        "text": "A neighborhood coffee shop of my own, where good coffee brings people together. Becoming a coffee shop owner sounds like a lovely possibility."
      }
    ]
  },
  "fitness": {
    "title": "Wellness",
    "label": "BODY & MIND",
    "caption": "A brighter mind. A stronger body.",
    "lead": "I care about nutrition, movement, and the way I look after myself.",
    "sections": [
      {
        "title": "Growing together",
        "text": "I believe an aspiring mind deserves a strong, energetic body to match. Taking care of my health is one of the most worthwhile investments I can make."
      },
      {
        "title": "Still learning",
        "text": "Exercise, everyday food choices, and learning more about nutrition. A little more understanding, one step at a time."
      }
    ]
  },
  "cooking": {
    "title": "Cooking",
    "label": "EVERYDAY CREATIVITY",
    "caption": "A little kitchen therapy.",
    "lead": "Sometimes, experimenting in the kitchen is how I unwind.",
    "sections": [
      {
        "title": "Room to experiment",
        "text": "I enjoy figuring out a dish, working with ingredients, and making something with my own hands."
      },
      {
        "title": "On the table",
        "text": "Chinese food and lighter, balanced meals are both welcome here. There is room for comfort and a little everyday creativity."
      }
    ]
  },
  "music": {
    "title": "Music",
    "label": "A LITTLE DIFFERENT RHYTHM",
    "caption": "A song, and a little room to feel.",
    "lead": "Music is another little world I like to step into.",
    "sections": [
      {
        "title": "Press play",
        "text": "A melody can change the feeling of an ordinary moment. Sometimes, listening is enough."
      },
      {
        "title": "Notes to keep",
        "text": "A place for the songs, thoughts, and small moments I want to keep."
      }
    ]
  },
  "travel": {
    "title": "Travel",
    "label": "OUT IN THE WORLD",
    "caption": "One more corner of the map.",
    "lead": "There is an old Chinese saying: “read ten thousand books and travel ten thousand miles.” I want to keep unlocking the world map.",
    "sections": [
      {
        "title": "Out into the world",
        "text": "New places bring new perspectives. I want to see more, experience more, and keep my curiosity with me."
      },
      {
        "title": "Little things, kept",
        "text": "I bring a little piece of a place back in a magnet. My collection is a small map of memories, with more still to discover."
      }
    ]
  },
  "photography": {
    "title": "Photography",
    "label": "A WAY OF SEEING",
    "caption": "A little more attention to the ordinary.",
    "lead": "Photography is a way to pause and look a little closer.",
    "sections": [
      {
        "title": "Through the lens",
        "text": "Light, details, and the small things that catch my eye. I like the different ways a photograph lets me see."
      },
      {
        "title": "A frame to return to",
        "text": "This is where I will keep selected images and the thoughts behind them. A little collection of ways of seeing."
      }
    ]
  }
};
const profile={email:"ying.jin0830@gmail.com",resume:"assets/docs/Ying-Jin-Resume.pdf"};
window.YingContent = { experiences, skills, places, topics, profile };
})();
