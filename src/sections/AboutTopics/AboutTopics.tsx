import IconTeam from '@/assets/icons/IconTeam';
import IconHandshake from '@/assets/icons/IconHandshake';
import IconBulb from '@/assets/icons/IconBulb';
import styles from "./AboutTopics.module.css";

type AboutTopicsProps = {
    contentColor?: string;
    backgroundColor?: string;
    variant?: string;
};

const topics = [
    {
        icon: IconTeam,
        title: "Expert Guidance",
        description: "Our experienced real estate professionals are here to assist you every step of the way, whether you're buying, selling, or renting."
    },
    {
        icon: IconHandshake,
        title: "Personalized Service",
        description: "We understand that every client is unique, and we tailor our services to match your specific needs and preferences."
    },
    {
        icon: IconBulb,
        title: "Seamless Experience",
        description: "With cutting-edge technology and market insights, we make property searching and transactions smooth, efficient, and stress-free."

    }
];

const AboutTopics = ({ contentColor, backgroundColor, variant }: AboutTopicsProps) => {
  return(
    <div className={`${styles.aboutTopics} ${variant === 'compact' ? styles.compact : ''}`} style={{backgroundColor: backgroundColor ? backgroundColor : ''}}>
        {topics.map((topic) => {
            const Icon = topic.icon;

            return (
                <div key={topic.title}>
                    <Icon color={contentColor === 'white' ? 'white' : ''} />
                    <h4 style={{color: contentColor === 'white' ? 'white' : ''}}>{topic.title}</h4>
                    <p style={{color: contentColor === 'white' ? 'white' : ''}}>{topic.description}</p>
                </div>
            );
        })}
    </div>);
};

export default AboutTopics;