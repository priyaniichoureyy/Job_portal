import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Swal from 'sweetalert2';

const Jobdetails = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        
        // Fetch job details
        fetch(`http://localhost:8080/all-jobs/${id}`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch job details");
                }
                return res.json();
            })
            .then((data) => {
                console.log("Fetched job data:", data); 
                setJob(data);  
                setLoading(false);  
            })
            .catch((error) => {
                console.error("Error fetching job details:", error);
                setLoading(false);
            });
    }, [id]);

    const handleApply = async () => {
        const { value: url } = await Swal.fire({
            input: "url",
            inputLabel: "GitHub Profile URL",
            inputPlaceholder: "Enter your GitHub profile URL",
        });
        
        // Check if the URL is a valid GitHub profile link
        const githubRegex = /^https:\/\/github\.com\/[a-zA-Z0-9-]+$/;
        if (url && githubRegex.test(url)) {
            Swal.fire({
                title: "Thank you for applying!",
                text: "Application submitted successfully.",
                icon: "success",
            });
        } else if (url) {
            Swal.fire({
                title: "Invalid URL",
                text: "Please enter a valid GitHub profile URL.",
                icon: "error",
            });
        }
    };

    return (
        <div className="container px-4 mx-auto max-w-screen-2xl xl:px-24">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Job Details</h1>
                <button 
                    className="py-3 mx-6 my-6 text-white bg-blue-600 rounded px-7 hover:bg-blue-700"
                    onClick={handleApply}
                >
                    Apply Now
                </button>
            </div>
    
            <div className="p-8 text-gray-700 bg-gray-100 rounded-lg shadow-lg">
                <pre className="text-lg leading-relaxed whitespace-pre-wrap">
                    <span className="text-2xl font-semibold text-gray-900">Job Title:</span> Software Engineer
                    <br /><span className="text-2xl font-semibold text-gray-900">Company:</span> Linear Company
                    <br /><span className="text-2xl font-semibold text-gray-900">Location:</span> Remote
                    <br /><span className="text-2xl font-semibold text-gray-900">Employment Type:</span> Full-time

                    <br /><br /><span className="text-xl font-semibold text-blue-800 ">About Linear Company</span>
                    <br />Linear Company is a fast-growing technology company specializing in innovative software solutions for various industries. We are dedicated to creating impactful technology, fostering a collaborative and inclusive culture, and empowering our team to build industry-leading products.

                    <br /><br /><span className="text-xl font-semibold text-blue-800">Job Description</span>
                    <br />As a Software Engineer at Linear Company, you will be responsible for developing and maintaining high-quality code, collaborating with cross-functional teams, and contributing to the design and implementation of new features. You will play a key role in building and refining products that impact thousands of users globally.

                    <br /><br /><span className="text-xl font-semibold text-blue-800">Key Responsibilities</span>
                    <ul className="mt-2 ml-5 list-disc list-inside">
                        <li>Write, test, and maintain clean, scalable code</li>
                        <li>Collaborate with product managers and designers to bring new features to life</li>
                        <li>Debug, troubleshoot, and optimize existing software</li>
                        <li>Participate in code reviews and provide constructive feedback</li>
                        <li>Contribute to the ongoing improvement of development processes and team collaboration</li>
                    </ul>

                    <br /><span className="text-xl font-semibold text-blue-800">Criteria for Applying</span>
                    <br />To be considered for this role, applicants should meet the following criteria:
                    <ul className="mt-2 ml-5 list-disc list-inside">
                        <li>Bachelor’s degree in Computer Science, Engineering, or equivalent practical experience</li>
                        <li>2+ years of experience in software development</li>
                        <li>Experience working in a team environment and familiarity with agile practices</li>
                    </ul>

                    <br /><span className="text-xl font-semibold text-blue-800">Required Skills</span>
                    <ul className="mt-2 ml-5 list-disc list-inside">
                        <li><strong>Technical Skills:</strong>
                            <ul className="ml-5 list-disc list-inside">
                                <li>Proficiency in Python, JavaScript, and React</li>
                                <li>Experience with AWS and Docker</li>
                                <li>Knowledge of data structures, algorithms, and database management</li>
                            </ul>
                        </li>
                        <li><strong>Soft Skills:</strong>
                            <ul className="ml-5 list-disc list-inside">
                                <li>Excellent communication and teamwork abilities</li>
                                <li>Strong problem-solving skills and attention to detail</li>
                                <li>Ability to work independently and manage time effectively</li>
                            </ul>
                        </li>
                    </ul>

                    <br /><span className="text-xl font-semibold text-blue-800"> Skills</span>
                    <ul className="mt-2 ml-5 list-disc list-inside">
                        <li>Familiarity with AI/ML and cloud infrastructure</li>
                        <li>Prior experience in a similar industry or role</li>
                    </ul>

                    <br /><span className="text-xl font-semibold text-blue-800">Benefits</span>
                    <ul className="mt-2 ml-5 list-disc list-inside">
                        <li>Competitive salary package</li>
                        <li>Flexible working hours and remote options</li>
                        <li>Health and wellness benefits</li>
                        <li>Professional development opportunities</li>
                    </ul>
                </pre>
            </div>
        </div>
    );
};

export default Jobdetails;
