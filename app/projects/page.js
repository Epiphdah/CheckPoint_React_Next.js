import ProjectCard from "../../components/ProjectCard";

export default function Projects(){

    const projects=[
        {
            title:"Smart City",
            description:"Application de gestion urbaine."
        },
        {
            title:"E-commerce",
            description:"Site de vente en ligne."
        }
    ];

    return(

        <div>

            <h1>Mes projets</h1>

            {
                projects.map((project,index)=>(
                    <ProjectCard
                        key={index}
                        title={project.title}
                        description={project.description}
                    />
                ))
            }

        </div>

    )

}