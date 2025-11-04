import commonAPI from "./commonApi"
import baseUrl from "./baseUrl"

// addResumeAPI-POST

export const addResumeAPI=async (resume)=>{
    return await commonAPI('POST',`${baseUrl}/resumes`,resume)
}

// editResumeAPI-PUT
export const  editResumeAPI=async(id,resume)=>{
    return await commonAPI('PUT',`${baseUrl}/resumes/${id}`,resume)
}

// addDownloadHistory-POST
export const addDownloadHistory=async(resume)=>{
    return await commonAPI('POST',`${baseUrl}/history`,resume)
}

// getHistoryAPI-GET
export const getHistoryAPI=async()=>{
    return await commonAPI('GET',`${baseUrl}/history`,{})
}

// deleteHistoryAPI-DELETE
export const deleteHistoryAPI=async(id)=>{
    return await commonAPI('DELETE',`${baseUrl}/history/${id}`,{})
}

// getResumeAPI
export const getResumeAPI=async(id)=>{
    return await commonAPI('GET',`${baseUrl}/resumes/${id}`,{})
}
