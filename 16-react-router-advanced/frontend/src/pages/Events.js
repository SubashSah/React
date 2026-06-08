
import EventsList from '../components/EventsList';
import { useLoaderData } from 'react-router-dom';

function EventsPage() {
    // const events = useLoaderData();
    const data = useLoaderData();
    if (data.isError) {
        return <p>Some error occurred!</p>
    }

    const events = data.events;
    return (
        <>
            <div style={{ textAlign: 'center' }}>


            </div>
            {<EventsList events={events} />}
        </>
    );
}

export default EventsPage;



export async function loader() {
    const response = await fetch('http://localhost:8080/events');

    if (!response.ok) {
        // return {isError: true, message: 'Could not fetch events.'}
        throw new Response(JSON.stringify({
            message: 'Could not fetch events.',
            status: 500,
        }));


    } else {
        //     const resData = await response.json();
        //     return resData.events;
        return response;
    }
}