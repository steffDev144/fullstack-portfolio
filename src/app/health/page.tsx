

async function getHealth() {
    const res = await fetch('http://localhost:3000/api/health', {
        cache: 'no-store',
    });

    return res.json();
}

export default async function HealthPage() {
    const data = await getHealth();

    return (
        <main style={{ padding: 24, fontFamily: 'monospace' }}>
            <h1>Health check</h1>
            <pre>{JSON.stringify(data, null, 2)}</pre>
        </main>
    )
}