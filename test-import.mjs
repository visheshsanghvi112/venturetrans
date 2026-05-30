// Quick test to see if metadata imports work
try {
  console.log('Testing metadata import...');
  const { defaultMetadata } = await import('./src/lib/metadata.ts');
  console.log('✅ Metadata imported successfully');
  console.log('Title:', defaultMetadata.title);
} catch (error) {
  console.error('❌ Error importing metadata:', error.message);
}
