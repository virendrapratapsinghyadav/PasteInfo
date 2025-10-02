import React from 'react'
import { FiClipboard, FiCopy, FiTrash2, FiShare2 } from 'react-icons/fi';
import { FaEye } from "react-icons/fa";
import { MdModeEdit } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { removeFromPastes, updateToPastes } from '../redux/pasteSlice';
import { FaRegCalendar } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';


const Card = ({ title, content, createdAt, id }) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleEdit = (pasteId) => {
        if (pasteId) {
            navigate(`/?pasteId=${pasteId}`)
        }
    }

    function handleView() {
        navigate(`/paste/${id}`)
    }

    function handleCopy() {
        const textToCopy = `Title: ${title}\n\nContent:\n${content}`;
        navigator.clipboard.writeText(textToCopy)
            .then(() => toast.success('Copied to clipboard'))
            .catch(() => toast('Failed to copy'));
    }

    function handleDelete() {
        dispatch(removeFromPastes(id))
    }

    function handleShare() {
        if (!navigator.share) {
            alert('Web Share API not supported in this browser.');
            return;
        }
        navigator.share({
            title: title,
            text: content,
            url: window.location.origin + `/?pasteId=${id}`,
        })
            .then(() => console.log('Content shared successfully'))
            .catch((error) => console.error('Error sharing:', error));
    }


    const formatted = new Date(createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });



    return (
        <div className="border border-gray-300 rounded-md p-4 shadow-md flex justify-between items-start gap-5">
            <div>
                <h3 className="text-lg font-semibold flex">{title}</h3>
                <p className="text-sm text-gray-700">{content}</p>
            </div>
            <div className='flex flex-col'>
                <div className="flex gap-3 items-center text-gray-600">
                    <MdModeEdit
                        title="Edit"
                        onClick={() => handleEdit(id)}
                        className="cursor-pointer hover:text-blue-500" />
                    <FaEye
                        title="View"
                        onClick={() => handleView()}
                        className="cursor-pointer hover:text-blue-500" />
                    <FiCopy
                        title="Copy"
                        onClick={() => handleCopy()}
                        className="cursor-pointer hover:text-green-500" />
                    <FiTrash2
                        title="Delete"
                        onClick={() => handleDelete()}
                        className="cursor-pointer hover:text-red-500" />
                    <FiShare2
                        title="Share"
                        onClick={() => handleShare()}
                        className="cursor-pointer hover:text-purple-500" />
                </div>
                <div className='mt-3 flex justify-end'>
                    <FaRegCalendar className='mt-1 mx-1' />
                    {formatted}
                </div>
            </div>
        </div>
    )
}

export default Card
