<script>
    import { getClient, GreetService } from "$lib/api";

    const { greet } = getClient(GreetService);

    const name = "John";
    /** @param {string} greeting  */
    async function greetinfo(greeting) {
        alert((await greet({ greeting, name })).message);
    }
</script>

Greetings:
<section>
    {#each ["Hi", "Hello"] as greeting}
        <button onclick={async () => await greetinfo(greeting)}
            >Greet with {greeting}&nbsp;</button
        >
    {/each}
</section>
