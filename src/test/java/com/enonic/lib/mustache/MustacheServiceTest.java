package com.enonic.lib.mustache;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import com.samskivert.mustache.MustacheException;

import com.enonic.xp.resource.ResourceKey;
import com.enonic.xp.testing.ScriptTestSupport;
import com.enonic.xp.trace.Trace;
import com.enonic.xp.trace.TraceManager;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

public class MustacheServiceTest
    extends ScriptTestSupport
{
    private MustacheService service;

    @Override
    protected void initialize()
        throws Exception
    {
        super.initialize();
        this.service = new MustacheService();
        this.service.initialize( newBeanContext( ResourceKey.from( "myapp:/site" ) ) );
    }

    @Test
    public void testProcess()
    {
        final MustacheProcessor processor = this.service.newProcessor();
        processor.setView( ResourceKey.from( "myapp:/test/view/test.html" ) );
        processor.setModel( null );
        processor.process();
    }

    @Test
    public void testMissingPartial()
    {
        final MustacheProcessor processor = this.service.newProcessor();
        processor.setView( ResourceKey.from( "myapp:/test/view/fruit-row.html" ) );
        processor.addPartial( "other", ResourceKey.from( "myapp:/test/view/fruit-details.html" ) );

        final MustacheException error = assertThrows( MustacheException.class, processor::process );
        assertEquals( "Unknown partial: details", error.getMessage() );
    }

    @Test
    public void testWithTracingEnabled()
    {
        final TraceManager manager = Mockito.mock( TraceManager.class );
        final Trace trace = Mockito.mock( Trace.class );
        Mockito.when( manager.newTrace( Mockito.any(), Mockito.any() ) ).thenReturn( trace );
        com.enonic.xp.trace.Tracer.setManager( manager );

        final MustacheProcessor processor = this.service.newProcessor();
        processor.setView( ResourceKey.from( "myapp:/test/view/test.html" ) );
        processor.setModel( null );
        processor.process();
    }
}
