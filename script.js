// Constant locations

    const locations = [
            {
            id: "pylon-1",
            name: "The Pylon",
            description: "One of PUP's iconic structures symbolizing the university's historical and educational foundation.",
            image: "Assets/PUP-pylon.jpg",
            shape: "rect",
            coords: "1080, 570, 1120, 610"
        },
            {
            id: "mural-2",
            name: "The Mural",
            description: "The mural is located at the main gate of the University Mabini Campus. The brass sculpture depicts the purposeful growth of the Filipino youth. It also signifies the role and responsibility of the youth in the progress and development of the nation, which the University recognizes.",
            image: "Assets/mural.jpg",
            shape: "circle",
            coords: "1030, 600, 20"
        },
            {
            id: "vistor-lounge-3",
            name: "Visitor's Lounge",
            description: "The Visitor's Lounge is a designated, welcoming space designed to serve as a central hub for guests, alumni, parents, and campus visitors of the Polytechnic University of the Philippines.",
            image: "Assets/visitor.png",
            shape: "circle",
            coords: "1044, 539, 20"
        },
            {
            id: "open-court-4",
            name: "Open Court",
            description: "The open court at PUP serves as a versatile outdoor space for sports, student gatherings, and dynamic campus activities under the open sky.",
            image: "Assets/open-court.jpg",
            shape: "circle",
            coords: "1089, 513, 20"
        },
            {
            id: "tennis-court-5",
            name: "Lawn Tennis Court",
            description: "The lawn tennis court at PUP offers a spacious, well-maintained outdoor venue for students to enjoy competitive and recreational play amid a vibrant campus setting.",
            image: "Assets/Lawn-tennis.jpg",
            shape: "circle",
            coords: "1000, 471, 20"
        },
            {
            id: "basketball-6",
            name: "Basketball Court",
            description: "The indoor basketball court at PUP provides a covered, all-weather venue for intense gameplay, training, and campus tournaments, fostering athletic excellence in a protected environment.",
            image: "Assets/bball.jpg",
            shape: "circle",
            coords: "913, 418, 20"
        },
            {
            id: "souvenir-shop-7",
            name: "Souvenir Shop",
            description: "Authorized provider of apparel and non-apparel souvenir/novelty items bearing the name of the University and official logo/trademark.",
            image: "Assets/souvenir.webp",
            shape: "circle",
            coords: "804, 474, 10"
        },
            {
            id: "mabini-shrine-8",
            name: "Mabini Shrine",
            description: "Noted for being the residence of Filipino military leader Apolinario Mabini who figured in the Philippine Revolution.",
            image: "Assets/mabini.webp",
            shape: "circle",
            coords: "711, 431, 10"
        },
            {
            id: "mabini-museum-9",
            name: "Mabini Museum",
            description: "Museo ni Apolinario Mabini at PUP is a historic shrine and learning hub honoring the life and legacy of the Sublime Paralytic.",
            image: "Assets/mabinim.jpg",
            shape: "circle",
            coords: "645, 433, 10"
        }, 
            {
            id: "obelisk-10",
            name: "Obelisk",
            description: "Depicts the strength of the Polytechnic University of the Philippines as an institution of higher learning, promoting educational and moral aims which are fortified by a determined leadership with a clear vision for the Filipino youth and an efficient support system inspired by the virtues of public service.",
            image: "Assets/PUP-obelisk.jpg",
            shape: "circle",
            coords: "753, 389, 10"
        },
            {
            id: "freedom-park-11",
            name: "Freedom Park",
            description: "The park is a multi-purpose area for large gatherings, such as the climate change action event with thousands of students, as well as for training exercises, like the fire rescue training held in 2017",
            image: "Assets/freedompark.jpg",
            shape: "circle",
            coords: "591, 414, 10"
        },      
            {
            id: "fountain-12",
            name: "Fountain Park",
            description: "Fountain Park at PUP is a peaceful space centered around a landmark fountain, ideal for rest and reflection.",
            image: "Assets/fountainpark.jpg",
            shape: "circle",
            coords: "500, 446, 10"
        },  
            {
            id: "chapel-13",
            name: "Inter-faith Chapel",
            description: "A sacred space designed to provide a welcoming environment for people of all faiths and beliefs to come together for prayer, reflection, and meditation, fostering spiritual growth, understanding, and respect for diversity.",
            image: "Assets/interfaith.jpg",
            shape: "circle",
            coords: "328, 455, 20"
        },
            {
            id: "main-14",
            name: "Main Academic Building",
            description: "Main Academic Building at PUP Mabini Campus, Santa Mesa, Manila.",
            image: "Assets/mainbuild.jpeg",
            shape: "circle",
            coords: "340, 317, 20"
        },
            {
            id: "gazebo-15",
            name: "Gazebo",
            description: "Located near the Oval",
            image: "Assets/gazebo.jpg",
            shape: "circle",
            coords: "481, 487, 20"
        },
            {
            id: "grandstand-16",
            name: "Grandstand",
            description: "The grandstand is a spectator seating structure that typically overlooks the university's oval or sports ground. It is an open-air venue.",
            image: "Assets/grandstand.jpg",
            shape: "circle",
            coords: "614, 481, 20"
        },
            {
            id: "oval-17",
            name: "Oval",
            description: "A large, open field that is a central part of the campus and serves as a major venue for various university activities, events, and student recreation.",
            image: "Assets/oval.jpg",
            shape: "circle",
            coords: "571, 579, 20"
        },
            {
            id: "atleta-18",
            name: "Tahanan ng Atleta",
            description: "This building is intended to provide housing to PUP athletes.",
            image: "Assets/tahanan.jpg",
            shape: "circle",
            coords: "540, 684, 20"
        },
            {
            id: "gabriela-19",
            name: "Gabriela Silang Building",
            description: "a building intended for student activities and offices, named after one of the revolutionary heroes.",
            image: "Assets/gabriela.jpeg",
            shape: "circle",
            coords: "429, 700, 20"
        },
            {
            id: "food-20",
            name: "Food and Nutrition Building",
            description: "The Food and Nutrition Building at PUP supports learning and research in health, dietetics, and culinary science.",
            image: "Assets/foodandnut.jpg",
            shape: "circle",
            coords: "118, 425, 20"
        },
            {
            id: "facilityman-21",
            name: "Facility Management Building",
            description: "Base for campus maintenance and operations.",
            image: "Assets/noimage.jpg",
            shape: "circle",
            coords: "86, 377, 20"
        }, 
            {
            id: "sampaguita-22",
            name: "Sampaguita Building",
            description: "University canteen",
            image: "Assets/sampaguitabuilding.jpg",
            shape: "circle",
            coords: "446, 255, 20"
        },
            {
            id: "student-center-23",
            name: "Student Center",
            description: "The Student Center at PUP is a dynamic space for student activities, collaboration, and campus engagement.",
            image: "Assets/studentcenter.jpg",
            shape: "circle",
            coords: "473, 269, 20"
        },
            {
            id: "cdr-24",
            name: "Charlie Del Rosario Building",
            description: "This is where the Office of Student Services is located, providing services and programs related to student welfare and development.",
            image: "Assets/CDR.jpg",
            shape: "circle",
            coords: "555, 283, 20"
        },  
            {
            id: "linear-25",
            name: "Linear Park",
            description: "The Linear Park at PUP offers a serene, tree-lined walkway that blends greenery with open space—perfect for quiet strolls, student hangouts, and reflective campus moments.",
            image: "Assets/linearpark.jpg",
            shape: "circle",
            coords: "562, 223, 20"
        },
            {
            id: "labhigh-26",
            name: "Laboratory High School Building",
            description: "The Laboratory High School Building at PUP supports secondary education with classrooms and facilities for hands-on learning and academic growth.",
            image: "Assets/labhigh.webp",
            shape: "circle",
            coords: "623, 233, 20"
        },
            {
            id: "printpress-27",
            name: "Printing Press Building",
            description: "The Printpress Building at PUP houses printing and publication services that support academic, administrative, and creative outputs across campus.",
            image: "Assets/printpress.jpg",
            shape: "circle",
            coords: "664, 177, 20"
        },
            {
            id: "propoff-28",
            name: "Property and Supply Management Office",
            description: "The Property and Supply Management Office at PUP oversees campus assets, procurement, and inventory to support university operations.",
            image: "Assets/noimage.jpg",
            shape: "circle",
            coords: "721, 195, 20"
        },
            {
            id: "water-29",
            name: "Water Tower",
            description: "The Water Tower at PUP is a key utility structure supporting campus-wide water distribution and infrastructure.",
            image: "Assets/watertower.jpg",
            shape: "circle",
            coords: "746, 218, 20"
        },
            {
            id: "nallrc-30",
            name: "Ninoy Aquino Learning Resource Center",
            description: "The NALLRC at PUP is a modern learning hub offering access to books, digital resources, and quiet study spaces.",
            image: "Assets/nallrc.jpg",
            shape: "circle",
            coords: "774, 273, 20"
        },
            {
            id: "lagoon-31",
            name: "Lagoon Commercial Spaces",
            description: "The Lagoon commercial spaces at PUP feature student-friendly stalls offering food, supplies, and services in a lively, accessible setting.",
            image: "Assets/lagooncommer.png",
            shape: "circle",
            coords: "582, 309, 20"
        },
            {
            id: "ampi-32",
            name: "Ampitheater",
            description: "The Amphitheater at PUP is an open-air venue for performances, assemblies, and student-led events.",
            image: "Assets/ampi.jpg",
            shape: "circle",
            coords: "505, 316, 20" 
        },
            {
            id: "lagoonpark-33",
            name: "Lagoon Park",
            description: "The Lagoon Park at PUP is a breezy, tree-shaded hangout spot where students relax, recharge, and connect between classes.",
            image: "Assets/lagoon.jpg",
            shape: "circle",
            coords: "481, 310, 20"
        },  
            {
            id: "nutfud-34",
            name: "Nutrition & Food Technology Research and Development Center Building",
            description: "The Nutrition and Food Tech R&D Center at PUP advances food science through research, innovation, and product development.",
            image: "Assets/noimage.jpg",
            shape: "circle",
            coords: "864, 263, 20"
        },
            {
            id: "human-35",
            name: "Human Kinetics Building",
            description: "The Human Kinetics Building at PUP supports physical education and sports science through training spaces, fitness labs, and activity rooms.",
            image: "Assets/human.jpeg",
            shape: "circle",
            coords: "845, 336, 20"
        },
            {
            id: "tahananngalumni-36",
            name: "Tahanan ng Alumni",
            description: "Tahanan ng Alumni at PUP is a welcoming space for graduates to reconnect, collaborate, and celebrate shared memories.",
            image: "Assets/alumni.jpg",
            shape: "circle",
            coords: "934, 330, 20"
        },
            {
            id: "pool-37",
            name: "Swimming Pool",
            description: "The Swimming Pool at PUP is a training and recreation facility for aquatic sports, classes, and student wellness.",
            image: "Assets/pool.jpg",
            shape: "circle",
            coords: "964, 365, 20"
        },
            {
            id: "multi-38",
            name: "Multi-purpose Building",
            description: "The Multipurpose Building at PUP is a flexible venue for seminars, workshops, student activities, and administrative functions.",
            image: "Assets/multi.png",
            shape: "circle",
            coords: "1120, 389, 20"
        },
            {
            id: "engsci-39",
            name: "Engineering and Science Research Center",
            description: "The Engineering and Science Research Center at PUP supports innovation and experimentation through specialized labs, research spaces, and technical facilities.",
            image: "Assets/engsci.jpg",
            shape: "circle",
            coords: "1213, 475, 20"
        },
            {
            id: "commbui-40",
            name: "Communication Building",
            description: "The Communication Building at PUP hosts media and journalism programs, with studios and labs for hands-on creative training.",
            image: "Assets/commbui.jpg",
            shape: "circle",
            coords: "1043, 148, 20"
        },
            {
            id: "puptheater-41",
            name: "PUP Theater",
            description: "The PUP Theater is a cultural and performance venue within the Polytechnic University of the Philippines, designed to host plays, concerts, academic forums, and student showcases.",
            image: "Assets/theater.jpg",
            shape: "circle",
            coords: "1033, 119, 20"
        },
            {
            id: "eab-42",
            name: "Engineering and Architecture Building",
            description: "The Engineering and Architecture Building hosts tech and design programs with labs, studios, and classrooms.",
            image: "Assets/cea.png",
            shape: "circle",
            coords: "1102, 113, 20"
        },
            {
            id: "condo-43",
            name: "Condotel",
            description: "The PUP Condotel provides on-campus lodging for guests, visiting faculty, and event participants, offering modest accommodations near university facilities.",
            image: "Assets/condotel.png",
            shape: "circle",
            coords: "962, 62, 20"
        },
            {
            id: "ndctennis-44",
            name: "NDC Tennis Court and Clubhouse",
            description: "The NDC Tennis Court and Clubhouse at PUP offers a dedicated space for tennis training, recreation, and athlete support, complete with adjacent facilities for rest, preparation, and coordination.",
            image: "Assets/tennis.png",
            shape: "circle",
            coords: "1159, 125, 20"
        },
            {
            id: "ndc-45",
            name: "NDC Covered Court",
            description: "The NDC Covered Court at PUP is a spacious venue for sports events, student assemblies, and large-scale university activities.",
            image: "Assets/covered.png",
            shape: "circle",
            coords: "1159, 100, 20"
        },  
            {
            id: "bpo-46",
            name: "Business Processing Office",
            description: "The Business Processing Office (BPO) at PUP is part of the College of Business Administration, supporting instruction in business process outsourcing and related fields.",
            image: "Assets/noimage.jpg",
            shape: "circle",
            coords: "1229, 103, 20"
        },
            {
            id: "it-47",
            name: "Information Technology Building",
            description: "The IT Building at PUP is a dedicated space for computing and information technology programs, equipped with computer laboratories, lecture rooms, and tech-focused facilities that support hands-on learning and digital innovation.",
            image: "Assets/it.jpeg",
            shape: "circle",
            coords: "1232, 55, 20"
        },
            {
            id: "antique-48",
            name: "Antique House",
            description: "A historic building that was transferred to the Polytechnic University of the Philippines by the National Development Company. The structure is significant due to its age and architectural style. AKA Carriedo Mansion.",
            image: "Assets/antique.png",
            shape: "circle",
            coords: "1145, 65, 20"
        },
            {
            id: "grad-49",
            name: "Graduate School",
            description: "The PUP Graduate School offers advanced academic programs and research opportunities for professionals and scholars.",
            image: "Assets/graduate.jpg",
            shape: "circle",
            coords: "1321, 24, 20"
        }, 
            {
            id: "hasmin-50",
            name: "Hasmin Building",
            description: "The buildiung houses the College Tourism, Hospitality and Transportation Management of the Polytechnic University of the Philippines.",
            image: "Assets/hasmin.jpg",
            shape: "circle",
            coords: "1396, 47, 20"
        },                       
        ];

        // gets map 
        const map = document.getElementById('pupmap');
        const container = document.body;

        // reads array of loc
        locations.forEach(loc => {
            // Create area
            const area = document.createElement('area');
            area.shape = loc.shape; // shape type
            area.coords = loc.coords; // coords
            area.href = '#'; // to make area interactive
        
            // show modal when cursor matches area
            area.onmouseover = () => showModal(loc.id); 
            // hide modal when cursor leaves area
            area.onmouseout = () => hideModal(loc.id);
            // add clickable area to map
            map.appendChild(area);

            // create modal for info
            const modal = document.createElement('div');
            // assign id
            modal.id = loc.id;
            // apply css .modal
            modal.className = 'modal';

            // modal visible when mouse inside it and not visible when out
            modal.onmouseover = () => showModal(loc.id);
            modal.onmouseout = () => hideModal(loc.id);
           
            // content of modal
            modal.innerHTML = `
                <img src="${loc.image}" alt="${loc.name}" />
                <h2>${loc.name}</h2>
                <p>${loc.description}</p>
            `;
            container.appendChild(modal);
        });

        // functions to show and hide modal
        function showModal(id) {
            document.getElementById(id).style.display = 'block';
        }

        function hideModal(id) {
            document.getElementById(id).style.display = 'none';
        }