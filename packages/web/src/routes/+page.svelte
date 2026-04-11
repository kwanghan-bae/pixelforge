<!-- packages/web/src/routes/+page.svelte -->
<script>
  import Header from '$lib/components/Layout/Header.svelte';
  import FilterBar from '$lib/components/Explore/FilterBar.svelte';
  import SubFilters from '$lib/components/Explore/SubFilters.svelte';
  import AssetGrid from '$lib/components/Explore/AssetGrid.svelte';
</script>

<Header />
<FilterBar />
<SubFilters />
<AssetGrid />
